(function() {
    // 1. TỰ ĐỘNG BƠM CSS VÀO HỆ THỐNG
    const style = document.createElement('style');
    style.innerHTML = `
        .tour-blocker { position: fixed; inset: 0; z-index: 99997; display: none; cursor: default; }
        .tour-blocker.active { display: block; }

        .tour-mask {
            position: fixed; z-index: 99998; border-radius: 6px; pointer-events: none; display: none;
            box-shadow: 0 0 0 2px #ea580c, 0 0 0 9999px rgba(15, 23, 42, 0.75);
            transition: top 0.3s ease, left 0.3s ease, width 0.3s ease, height 0.3s ease;
        }
        .tour-mask.active { display: block; }

        .tour-pulse {
            position: fixed; z-index: 99999; border-radius: 6px; pointer-events: none; display: none;
            animation: tourRadiate 2s infinite;
            transition: top 0.3s ease, left 0.3s ease, width 0.3s ease, height 0.3s ease;
        }
        .tour-pulse.active { display: block; }

        @keyframes tourRadiate {
            0% { box-shadow: 0 0 0 0 rgba(234, 88, 12, 0.8); }
            70% { box-shadow: 0 0 0 15px rgba(234, 88, 12, 0); }
            100% { box-shadow: 0 0 0 0 rgba(234, 88, 12, 0); }
        }

        @keyframes tourFadeInPopup {
            from { opacity: 0; transform: translateY(15px) scale(0.97); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .tour-tooltip { 
            position: fixed; z-index: 100000; background: white; border-radius: 8px; width: 340px; 
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.2); display: none; flex-direction: column; 
            overflow: hidden; border: 1px solid #e2e8f0; font-family: 'Roboto', sans-serif; opacity: 0; 
        }
        .tour-tooltip.active { display: flex; animation: tourFadeInPopup 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        .tour-header { padding: 12px 16px 6px 16px; background: #f8fafc; font-weight: 700; color: #0f172a; font-size: 14px; display: flex; justify-content: space-between; align-items: center; cursor: pointer;}
        .tour-status-bar { font-size: 11px; color: #64748b; padding: 0 16px 8px 16px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; cursor: pointer; }
        .tour-timer-bar { height: 3px; background: #ea580c; width: 100%; transition: width 1s linear; }

        .tour-body { padding: 16px; font-size: 13px; color: #475569; line-height: 1.6; cursor: pointer;}
        .tour-footer { padding: 12px 16px; background: white; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
        
        .tour-btn-nav { background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; padding: 6px 10px; border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: bold; transition: 0.2s;}
        .tour-btn-nav:hover:not(:disabled) { background: #e2e8f0; }
        .tour-btn-primary { background: #ea580c; color: white; border: 1px solid #ea580c; }
        .tour-btn-primary:hover:not(:disabled) { background: #c2410c; border-color: #c2410c; }
    `;
    document.head.appendChild(style);

    document.addEventListener("DOMContentLoaded", () => {
        const blocker = document.createElement('div'); blocker.id = 'tour-blocker'; blocker.className = 'tour-blocker';
        const mask = document.createElement('div'); mask.id = 'tour-mask'; mask.className = 'tour-mask';
        const pulse = document.createElement('div'); pulse.id = 'tour-pulse'; pulse.className = 'tour-pulse';
        const tooltip = document.createElement('div'); tooltip.id = 'tour-tooltip'; tooltip.className = 'tour-tooltip';
        
        document.body.appendChild(blocker); document.body.appendChild(mask); document.body.appendChild(pulse); document.body.appendChild(tooltip);
    });

    // --- HÀM BỔ TRỢ BƯỚC 5: CROSS-PAGE ROUTING & TRIGGER ACTION ---
    window.tourActionStep5 = function() {
        if (typeof closeModal === 'function') closeModal();
        window.location.hash = 'settlement'; 
        
        setTimeout(() => {
            if (window.dbState && window.dbState.qrTransactions) {
                let pendingTxs = window.dbState.qrTransactions.filter(tx => tx.collectionMode === "BATCH" && tx.feeAmount > 0 && !tx.batchId);
                if (pendingTxs.length > 0 && typeof triggerManualBatch === 'function') {
                    const origAlert = window.alert;
                    window.alert = function() { console.log("Tour suppressed system alert."); };
                    
                    triggerManualBatch(); 
                    
                    setTimeout(() => { window.alert = origAlert; }, 3000);
                }
            }
        }, 150);
    };

    window.tourReverseStep5 = function() {
        window.location.hash = 'config'; 
    };

    // 3. ENGINE LOGIC CHÍNH
    window.TourEngine = {
        stepIndex: 0,
        active: false,
        timer: null,
        timeLeft: 7, 
        isManual: false,
        _actionExecuted: false,
        
        steps: [
            {
                target: '[data-tour="menu-quan-ly"]', 
                title: "Menu Quản lý dịch vụ",
                desc: "Bổ sung Menu Quản lý dịch vụ. Bao gồm 2 phân hệ Cấu hình dịch vụ và Thu phí đối soát."
            },
            {
                target: '[data-tour="qr-config-card"]', 
                title: "Cấu hình cơ chế thu phí",
                desc: "Hiển thị thông tin cấu hình hiện tại:<br/><span style='display:inline-block; margin-top:4px;'>• Ngày hiệu lực</span><br/><span>• Cut off time</span>"
            },
            {
                target: '[data-tour="audit-log-table"]', 
                title: "Lịch sử cập nhật cơ chế",
                desc: "Ghi log thông tin khi người dùng chuyển đổi cơ chế thu phí, đảm bảo thông tin được lưu vết để phục vụ kiểm tra.<br/><br/><span style='font-style: italic; color: #64748b;'>* Mặc định có sẵn log đầu tiên với cơ chế thu phí theo lô (Batch) khi go-live.</span>",
                placement: "top-right"
            },
            {
                target: '[data-tour="config-modal"]', 
                title: "Thiết lập Cơ chế Thu phí - QR",
                desc: "Cho phép BVBank thiết lập cơ chế thu phí theo 02 chế độ:<br/><br/><span style='font-weight:bold; color:#0f172a;'>1. Theo Batch</span><br/>• Cấu hình Cut-off time<br/>• Cấu hình Ngày hiệu lực<br/>• Ghi chú lý do thay đổi<br/><br/><span style='font-weight:bold; color:#0f172a;'>2. Real-time</span><br/>• Tương tự như Batch nhưng không có Cut-off Time.<br/><br/><span style='font-style: italic; color: #64748b;'>* Sau khi Lưu -> Hệ thống sẽ chạy theo cấu hình mới và sinh Audit Log.</span>",
                action: "openConfigModal", 
                reverseAction: "closeModal",
                placement: "modal-right" // <--- CẬP NHẬT VỊ TRÍ MỚI THEO YÊU CẦU: BÊN PHẢI MODAL
            },
            {
                target: '.table-container', 
                title: "Sổ cái Đối soát & Phân bổ",
                desc: "Hệ thống vừa thực hiện Chạy lô đối soát.<br/><br/><span style='font-weight:bold; color:#0f172a;'>Quy tắc cập nhật:</span><br/>• Tự động gom các giao dịch phát sinh trong ngày theo từng Merchant.<br/>• Tạo mới các dòng đối soát (tính toán Tổng phí, Phí đã thu, Phí nợ).<br/><br/><b>Optimistic UI:</b> Hiển thị <span style='color:#ea580c; font-weight:bold;'>Đang xử lý</span> nhấp nháy khi gọi API Bank, và tự động chuyển <span style='color:#10b981; font-weight:bold;'>SUCCESS</span> khi hoàn tất.",
                action: "tourActionStep5",
                reverseAction: "tourReverseStep5",
                placement: "bottom-center" 
            }
        ],
        
        start: function() {
            this.active = true;
            this.stepIndex = 0;
            this.isManual = false;
            this._actionExecuted = false;
            document.getElementById('tour-blocker').classList.add('active');
            document.getElementById('tour-mask').classList.add('active');
            document.getElementById('tour-pulse').classList.add('active');
            
            if(window.location.hash !== '#config') {
                window.location.hash = 'config';
                setTimeout(() => this.renderStep(), 150);
            } else {
                this.renderStep();
            }
        },
        
        next: function(manual = false) {
            if (manual) this.isManual = true;
            this._actionExecuted = false; 
            this.stepIndex++;
            if (this.stepIndex >= this.steps.length) {
                this.end();
            } else {
                this.renderStep();
            }
        },

        prev: function(manual = true) {
            if (manual) this.isManual = true;
            if (this.stepIndex > 0) {
                const currentStep = this.steps[this.stepIndex];
                if (currentStep.reverseAction && typeof window[currentStep.reverseAction] === 'function') {
                    window[currentStep.reverseAction](); 
                }
                this.stepIndex--;
                this._actionExecuted = false;
                this.renderStep();
            }
        },
        
        end: function() {
            this.active = false;
            clearInterval(this.timer);
            document.getElementById('tour-blocker').classList.remove('active');
            document.getElementById('tour-mask').classList.remove('active');
            document.getElementById('tour-pulse').classList.remove('active');
            document.getElementById('tour-tooltip').classList.remove('active');
            
            if (typeof closeModal === 'function') closeModal();
        },
        
        renderStep: function() {
            if(!this.active) return;
            const step = this.steps[this.stepIndex];
            const tooltip = document.getElementById('tour-tooltip');

            if (step.action && !this._actionExecuted) {
                if (typeof window[step.action] === 'function') window[step.action]();
                this._actionExecuted = true;
                tooltip.classList.remove('active'); 
                setTimeout(() => this.renderStep(), 400); 
                return;
            }
            
            const targetEl = document.querySelector(step.target);
            if (!targetEl) {
                setTimeout(() => this.renderStep(), 100);
                return;
            }

            targetEl.scrollIntoView({ behavior: "smooth", block: "center" });

            const rect = targetEl.getBoundingClientRect();
            const mask = document.getElementById('tour-mask');
            const pulse = document.getElementById('tour-pulse');
            const padding = 6; 
            const pos = {
                top: `${rect.top - padding}px`, left: `${rect.left - padding}px`,
                width: `${rect.width + padding*2}px`, height: `${rect.height + padding*2}px`
            };
            [mask, pulse].forEach(el => { el.style.top = pos.top; el.style.left = pos.left; el.style.width = pos.width; el.style.height = pos.height; });

            tooltip.classList.remove('active'); 
            void tooltip.offsetWidth; 

            tooltip.innerHTML = `
                <div class="tour-header" onclick="TourEngine.switchToManual()">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="color: #ea580c; font-weight: bold;">${step.title}</span>
                        <span style="font-size: 12px; background: #e2e8f0; padding: 2px 8px; border-radius: 12px; color: #475569;">
                            ${this.stepIndex + 1} / ${this.steps.length}
                        </span>
                    </div>
                    <button onclick="TourEngine.end(); event.stopPropagation();" title="Thoát hướng dẫn" style="background: none; border: none; color: #94a3b8; font-size: 18px; cursor: pointer; line-height: 1; padding: 0 4px;">&times;</button>
                </div>
                <div class="tour-status-bar" onclick="TourEngine.switchToManual()">
                    <span style="font-style: italic;">* Bấm vào khung để dừng tự động</span>
                    <span id="tour-timer-text" style="color: #ea580c; font-weight: bold;">${this.isManual ? 'Thủ công' : '7s'}</span>
                </div>
                <div class="tour-timer-bar" id="tour-timer-bar" style="width: ${this.isManual ? '0%' : '100%'}"></div>
                <div class="tour-body" onclick="TourEngine.switchToManual()">${step.desc}</div>
                <div class="tour-footer">
                    <button onclick="TourEngine.end()" style="background: none; border: none; color: #94a3b8; font-size: 12px; cursor: pointer; font-weight: 500;">Bỏ qua</button>
                    <div style="display: flex; gap: 6px;">
                        <button onclick="TourEngine.prev(true)" class="tour-btn-nav" ${this.stepIndex === 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
                            &larr; Trước
                        </button>
                        <button onclick="TourEngine.next(true)" class="tour-btn-nav tour-btn-primary">
                            ${this.stepIndex === this.steps.length - 1 ? 'Hoàn tất &#10003;' : 'Tiếp &rarr;'}
                        </button>
                    </div>
                </div>
            `;

            tooltip.classList.add('active'); 
            
            const tWidth = tooltip.offsetWidth;
            const tHeight = tooltip.offsetHeight;
            let tTop, tLeft;
            
            // --- ĐIỀU CHỈNH CÔNG THỨC ĐỊNH VỊ MỚI ---
            if (step.placement === 'top-right') {
                tTop = rect.top - tHeight - 20; 
                tLeft = rect.right - tWidth;
            } else if (step.placement === 'modal-right') {
                // Định vị chuẩn xác theo hình vẽ tay (Khoanh vàng): Nằm cạnh mép phải, ngang hàng với mép trên của Modal
                tTop = rect.top; 
                tLeft = rect.right + 20; 

                // Xử lý chống tràn màn hình (Nếu màn hình hẹp, ép dính vào lề phải màn hình)
                if (tLeft + tWidth > window.innerWidth) {
                    tLeft = window.innerWidth - tWidth - 20;
                }
            } else if (step.placement === 'bottom-center') {
                tTop = rect.bottom + 20;
                tLeft = rect.left + (rect.width / 2) - (tWidth / 2);
            } else {
                tTop = rect.top + (rect.height / 2) - (tHeight / 2); 
                tLeft = rect.right + 20;
                if (tLeft + tWidth > window.innerWidth) {
                    tLeft = rect.left - tWidth - 20; 
                    if (tLeft < 0) { 
                        tLeft = rect.left + (rect.width / 2) - (tWidth / 2); 
                        tTop = rect.bottom + 20; 
                    }
                }
            }

            // Safety Bounds (Chống rớt ra ngoài top/bottom)
            if (tTop < 10) tTop = 10;
            if (tTop + tHeight > window.innerHeight) tTop = window.innerHeight - tHeight - 10;
            if (tLeft < 10) tLeft = 10;

            tooltip.style.top = `${tTop}px`; 
            tooltip.style.left = `${tLeft}px`;

            this.resetTimer();
        },

        switchToManual: function() {
            this.isManual = true;
            clearInterval(this.timer);
            const count = document.getElementById('tour-timer-text');
            if (count) count.innerText = 'Thủ công';
            const bar = document.getElementById('tour-timer-bar');
            if (bar) bar.style.width = '0%';
        },

        resetTimer: function() {
            clearInterval(this.timer);
            if (this.isManual) return;
            this.timeLeft = 7; 
            this.timer = setInterval(() => {
                this.timeLeft--;
                const count = document.getElementById('tour-timer-text');
                const bar = document.getElementById('tour-timer-bar');
                if (count) count.innerText = `${this.timeLeft}s`;
                if (bar) bar.style.width = `${(this.timeLeft / 7) * 100}%`;
                if (this.timeLeft <= 0) this.next(false);
            }, 1000);
        }
    };
})();   