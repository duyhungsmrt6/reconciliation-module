const docData = {
  title: "Hướng dẫn: Thiết lập và Vận hành Tự động Thu phí QR",
  lastUpdated: "20/04/2026",
  sections: [
    {
      id: "overview",
      title: "1. Tổng quan tính năng",
      content: `
                
                <div class="bg-slate-50 border-l-4 border-slate-500 p-4 mb-8 rounded-r-md shadow-sm">
                    <div class="flex items-start gap-3">
                        <i data-lucide="info" class="w-5 h-5 text-slate-600 mt-0.5 shrink-0"></i>
                        <div>
                            <h4 class="font-bold text-slate-800 text-[14px] mb-1">Lưu ý chung về tài liệu</h4>
                            <p class="text-[14px] text-gray-700 leading-relaxed m-0">
                                Nội dung trong tài liệu này tập trung định hình <strong>ý tưởng giải pháp cốt lõi</strong> và mô tả các <strong>luồng nghiệp vụ chính</strong>. Trong quá trình triển khai thực tế, cấu trúc hệ thống có thể sẽ được tinh chỉnh và bổ sung thêm các luồng xử lý phụ hoặc các kịch bản ngoại lệ nhằm đảm bảo tính chặt chẽ, an toàn và tối ưu hóa công tác vận hành.
                            </p>
                        </div>
                    </div>
                </div>
                <div class="info-box mb-6">
                    <h4>Tính năng chính</h4>
                    <ul class="mb-0 list-disc ml-5">
                        <li>Thiết lập cơ chế thu phí dịch vụ QR.</li>
                        <li>Đối soát, thu phí hàng ngày theo chế độ thu phí.</li>
                        <li>Theo dõi Audit log.</li>
                        <li>Xử lý các trường hợp ngoại lệ trong quá trình vận hành tự động.</li>
                        
                    </ul>
                </div>
                <p>Tính năng <strong>Tự động thu phí QR</strong> giúp tự động hóa hoàn toàn quy trình thu phí giao dịch theo chế độ CoT hoặc Real-time thông qua giao tiếp giữa hệ thống Digistore và Core Banking để xử lý và nhận kết quả.</p>
                <p><strong>Lợi ích cốt lõi:</strong></p>
                <ul class="list-disc ml-5 mb-4">
                    <li>Giảm 90% thời gian tác vụ thủ công cho Kế toán.</li>
                    <li>Thông tin cập nhật và đồng bộ liền mạch giữa các hệ thống, loại bỏ rủi ro sai lệch dữ liệu.</li>
                    <li>Lưu vết rõ ràng cho mọi cấu hình và thao tác thu phí trên hệ thống MDP.</li>
                </ul>
            `,
    },
    {
      id: "key-concepts",
      title: "2. Các khái niệm chính",
      content: `
                <p>Hệ thống cung cấp 02 Cơ chế thu phí riêng biệt, áp dụng cho toàn bộ merchant sử dụng dịch vụ QR trên Digistore:</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                    <div class="border border-gray-200 p-5 rounded-sm bg-white shadow-sm border-t-4 border-t-[#475569]">
                        <div class="flex items-center gap-2 mb-3">
                            <i data-lucide="layers" class="w-5 h-5 text-[#475569]"></i>
                            <h4 class="font-bold text-[15px] text-gray-900 uppercase">Thu theo lô (Batch)</h4>
                        </div>
                        <p class="text-[14px] text-gray-600 mb-0">Giao dịch sinh ra trong ngày sẽ được hệ thống tổng hợp. Đúng vào giờ <strong>Cut-off Time (CoT)</strong>, hệ thống chốt sổ thành một Lô duy nhất (ví dụ: QR-180426-0000001) và gọi API thu phí sang hệ thống BVBank để xử lý và nhận kết quả.</p>
                    </div>
                    <div class="border border-gray-200 p-5 rounded-sm bg-white shadow-sm border-t-4 border-t-[#0f766e]">
                        <div class="flex items-center gap-2 mb-3">
                            <i data-lucide="zap" class="w-5 h-5 text-[#0f766e]"></i>
                            <h4 class="font-bold text-[15px] text-gray-900 uppercase">Thu tức thì (Real-time)</h4>
                        </div>
                        <p class="text-[14px] text-gray-600 mb-0">Hệ thống gọi API thu phí <strong>ngay lập tức</strong> sang hệ thống BVBank khi phát sinh giao dịch thành công. Trạng thái thu phí được cập nhật trên từng giao dịch và trên thông tin tổng hợp theo ngày.</p>
                    </div>
                </div>
            `,
    },
    {
      id: "step-config",
      title: "3. Hướng dẫn: Thiết lập & Thay đổi Cơ chế",
      content: `
                <!-- Đường dẫn -->
                <div class="bg-gray-50 border border-gray-200 rounded-sm p-3 mb-6 inline-flex items-center gap-2 text-[14px] text-gray-700 shadow-sm">
                    <i data-lucide="map-pin" class="w-4 h-4 text-gray-500"></i>
                    <strong>Đường dẫn:</strong> Quản lý dịch vụ <i data-lucide="chevron-right" class="w-3 h-3 text-gray-400"></i> Cấu hình dịch vụ
                </div>

                <!-- Các bước thực hiện -->
                <ol class="list-decimal ml-5 space-y-3 text-gray-800 mb-6">
                    <li>Click vào nút <strong>[Thiết lập Cơ chế]</strong>, hệ thống sẽ hiển thị một Popup để cấu hình.</li>
                    <li>Điền thông số cấu hình:
                        <ul class="list-disc ml-5 mt-2 space-y-1.5 text-gray-600 text-[14px]">
                            <li><strong>Ngày hiệu lực:</strong> Xác định thời điểm hệ thống chuyển đổi (Bắt buộc).</li>
                            <li><strong>Ghi chú:</strong> Nhập lý do thay đổi để lưu vết (Không bắt buộc).</li>
                            <li><strong>Cut-off Time:</strong> Chỉ áp dụng khi bạn chọn cơ chế theo Batch.</li>
                        </ul>
                    </li>
                    <li>Bấm nút <strong>[Lưu thiết lập]</strong>.</li>
                </ol>

                <!-- Kết quả -->
                <div class="bg-[#f0fdf4] border border-[#dcfce7] text-[#15803d] px-4 py-3 rounded-sm flex items-start gap-2 mb-8 text-[14px] shadow-sm">
                    <i data-lucide="check-circle-2" class="w-5 h-5 flex-shrink-0 mt-0.5"></i>
                    <p class="mb-0"><strong>Kết quả:</strong> Sau khi cấu hình, hệ thống sẽ hiển thị thông tin thay đổi ở phiên bản <em>Cấu hình dự kiến</em> và tự động ghi log vào Lịch sử cập nhật hệ thống.</p>
                </div>
                
                <div class="mt-6 mb-8 bg-blue-50 border-l-4 border-[#1f2b7b] p-4 rounded-r-md shadow-sm">
                    <div class="flex items-start gap-3">
                        <i data-lucide="info" class="w-5 h-5 text-[#1f2b7b] mt-0.5 shrink-0"></i>
                        <div>
                            <h4 class="font-bold text-[#1f2b7b] text-[14px] mb-1">Nguyên tắc cập nhật</h4>
                            <p>Hệ thống <strong>KHÔNG</strong> cho phép đổi cơ chế ngay lập tức trong ngày. Mọi cấu hình thay đổi (từ Batch <-> RT) bắt buộc phải chọn <strong>Ngày hiệu lực ở tương lai</strong> (từ 00:00 ngày T+1). Điều này giúp chốt dứt điểm dữ liệu ngày cũ, tránh xung đột.</p>
                            <p>Nếu chỉ thay đổi tham số Cut-off Time (CoT) của cơ chế Batch hiện tại, hệ thống cho phép có hiệu lực ngay trong ngày (với điều kiện CoT mới > thời gian hiện tại của hệ thống + 5 phút).</p>
                        </div>
                    </div>
                </div>
                <!-- Kịch bản chuyển đổi -->
                <div class="space-y-4 mb-8">
                    <!-- Kịch bản 1 -->
                    <div class="border border-[#e2e8f0] bg-white rounded-sm shadow-sm overflow-hidden">
                        <div class="bg-[#f8fafc] px-4 py-2.5 border-b border-[#e2e8f0]">
                            <h4 class="font-bold text-[#1f2b7b] text-[14px] m-0">Kịch bản 1: Thay đổi từ thu theo Batch &rarr; Real-time</h4>
                        </div>
                        <div class="p-4">
                            <p class="font-semibold text-[13px] text-gray-800 mb-2">Logic xử lý tại thời điểm TGHL (00:00:00):</p>
                            <ul class="list-disc ml-5 mb-0 text-[14px] text-gray-700 space-y-1.5">
                                <li><strong>Xử lý giao dịch cũ:</strong> Đúng tại thời điểm 00:00:00 của ngày TGHL, hệ thống tự động kích hoạt một tiến trình thu phí theo lô cuối cùng. Tiến trình này sẽ quét toàn bộ các giao dịch có nhãn <strong>Đối soát phí</strong> = &lt;Chờ xếp lô&gt; (phát sinh từ sau giờ CoT của ngày hôm trước đến 23:59:59) để đóng thành một Lô cuối cùng và thực hiện thu phí.</li>
                                <li><strong>Xử lý giao dịch mới:</strong> Các giao dịch phát sinh từ 00:00:00 trở đi sẽ được thu phí theo cơ chế mới.</li>
                            </ul>
                        </div>
                    </div>

                    <!-- Kịch bản 2 -->
                    <div class="border border-[#e2e8f0] bg-white rounded-sm shadow-sm overflow-hidden">
                        <div class="bg-[#f8fafc] px-4 py-2.5 border-b border-[#e2e8f0]">
                            <h4 class="font-bold text-[#1f2b7b] text-[14px] m-0">Kịch bản 2: Thay đổi từ thu Real-time &rarr; Theo Batch</h4>
                        </div>
                        <div class="p-4">
                            <p class="font-semibold text-[13px] text-gray-800 mb-2">Logic xử lý tại thời điểm TGHL (00:00:00):</p>
                            <ul class="list-disc ml-5 mb-0 text-[14px] text-gray-700 space-y-1.5">
                                <li><strong>Xử lý giao dịch mới:</strong> Các giao dịch phát sinh từ 00:00:00 của ngày TGHL trở đi sẽ được gắn <strong>Đối soát phí</strong> = &lt;Chờ xếp lô&gt; chờ đến giờ CoT mới để được gom lô thu phí.</li>
                                <li><strong>Xử lý công nợ cũ:</strong> Đối với các giao dịch real-time trước đó bị thất bại, vẫn tồn tại độc lập trong danh sách Lỗi ngoại lệ để xử lý thủ công và không bị tính vào batch của cơ chế mới.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <h3 class="mt-8 mb-5">Giao diện Thiết lập Cơ chế (Popup)</h3>
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 mt-4 mb-8">
                    <img src="popup-config_diagram.png" alt="Sequence Diagram Cấu hình" class="w-full object-contain max-h-[450px] cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02] bg-white" onclick="openDiagramModal('popup-config_diagram.png')">
                    
                    <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('popup-config_diagram.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to biểu đồ
                        </button>
                    </div>
                </div>

                <h3 class="mt-10 mb-4">Giao diện Tổng quan Cấu hình</h3>
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 mt-4 mb-8">
                    <img src="config-log.png" alt="Sequence Diagram Cấu hình" class="w-full object-contain max-h-[450px] cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02] bg-white" onclick="openDiagramModal('config-log.png')">
                    
                    <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('config-log.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to biểu đồ
                        </button>
                    </div>
                </div>
                
                
                <!-- Hướng dẫn Hủy lịch -->
                <div class="warning-box mt-4 mb-8">
                    <i data-lucide="rotate-ccw" class="w-6 h-6 text-[#d97706] flex-shrink-0 mt-0.5"></i>
                    <div>
                        <h4 class="font-semibold text-[#b45309] mb-1">Xử lý khi có sai sót: Hủy Cấu hình dự kiến</h4>
                        <p class="text-[#92400e] text-[14px] mb-2">Trong trường hợp thiết lập sai thông số hoặc muốn giữ nguyên cơ chế cũ, bạn có thể Hủy lịch trước Thời gian hiệu lực của cơ chế mới:</p>
                        <ol class="list-decimal ml-4 text-[14px] text-[#92400e] space-y-1 mb-0">
                            <li>Tại thẻ <strong>Cấu hình dự kiến</strong>, click vào nút <span class="border border-red-200 bg-white text-red-600 px-1.5 py-0.5 rounded text-[11px] font-bold mx-1">Hủy lịch</span>.</li>
                            <li>Hệ thống sẽ xóa bỏ cấu hình chờ áp dụng này.</li>
                            <li>Dịch vụ sẽ tiếp tục chạy bình thường theo thiết lập ở thẻ <strong>Đang áp dụng</strong>. Lịch sử Hủy bỏ cũng sẽ được ghi nhận vào Lịch sử cập nhật bên dưới.</li>
                        </ol>
                    </div>
                </div>

                <h3 class="mt-10 mb-4">Sơ đồ luồng Nghiệp vụ Thiết lập và thay đổi cơ chế</h3>
                <p>Sơ đồ dưới đây mô tả 3 luồng tác vụ chính dưới góc độ Vận hành: Cách hệ thống xử lý BVBank Lên lịch, Hủy lịch, và Cơ chế tự động kích hoạt vào lúc 00:00 của hệ thống.</p>
                
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 mt-4 mb-8">
                    <img src="mode-config_diagram.png" alt="Sequence Diagram Cấu hình" class="w-full object-contain max-h-[450px] cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02] bg-white" onclick="openDiagramModal('mode-config_diagram.png')">
                    
                    <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('mode-config_diagram.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to biểu đồ
                        </button>
                    </div>
                </div>
                <h3 class="mt-10 mb-4">Diễn giải chi tiết Luồng Nghiệp vụ Thiết lập và Thay đổi cơ chế</h3>
                <p>Quy trình cấu hình cơ chế thu phí yêu cầu sự kiểm soát chặt chẽ nhằm đảm bảo tính toàn vẹn của dữ liệu dòng tiền, đặc biệt là trong các thời điểm chuyển giao cơ chế. Dưới đây là diễn giải chi tiết các bước vận hành:</p>

                <div class="space-y-6 mt-6 mb-8">
                    <div class="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden">
                        <div class="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                            <i data-lucide="settings-2" class="w-5 h-5 text-slate-600"></i>
                            <h4 class="font-bold text-slate-800 text-[14px] m-0">Kịch bản 1: Thiết lập cơ chế thu phí lần đầu</h4>
                        </div>
                        <div class="p-5">
                            <div class="space-y-4 text-[14px] text-gray-700">
                                <p><strong>Bước 1: Truy cập cấu hình.</strong> Cán bộ Vận hành truy cập vào hồ sơ của Merchant hoặc giao diện Cấu hình hệ thống để tiến hành gán cơ chế thu phí (Real-time hoặc Theo Lô/Batch).</p>
                                
                                <p><strong>Bước 2: Thiết lập tham số.</strong> 
                                    <ul class="list-disc pl-5 mt-1 space-y-1 text-[13px] text-gray-600">
                                        <li>Nếu chọn <strong>Real-time</strong>: Hệ thống ghi nhận trạng thái kích hoạt ngay lập tức.</li>
                                        <li>Nếu chọn <strong>Theo Lô (Batch)</strong>: Vận hành bắt buộc phải khai báo thêm tham số <em>Giờ Cut-off</em> (ví dụ: 23:30 hàng ngày).</li>
                                    </ul>
                                </p>
                                
                                <p><strong>Bước 3: Lưu và Kích hoạt.</strong> Hệ thống MDP kiểm tra tính hợp lệ của dữ liệu, tiến hành lưu trữ cấu hình mới vào cơ sở dữ liệu và ghi nhận thao tác vào Audit Log (Nhật ký hệ thống). Mọi giao dịch phát sinh từ thời điểm này sẽ áp dụng theo rule mới.</p>
                            </div>
                        </div>
                    </div>

                    <div class="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden">
                        <div class="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                            <i data-lucide="arrow-left-right" class="w-5 h-5 text-slate-600"></i>
                            <h4 class="font-bold text-slate-800 text-[14px] m-0">Kịch bản 2: Thay đổi cơ chế (Xử lý trạng thái chuyển tiếp)</h4>
                        </div>
                        <div class="p-5">
                            <div class="space-y-4 text-[14px] text-gray-700">
                                <p><strong>Bước 1: Khởi tạo yêu cầu thay đổi.</strong> Vận hành thao tác thay đổi từ cơ chế hiện tại sang cơ chế mới (Ví dụ: Từ Batch chuyển sang Real-time). MDP tiếp nhận yêu cầu thay đổi cấu hình.</p>
                                
                                <p><strong>Bước 2: Hệ thống kiểm tra giao dịch tồn đọng (Pending Check).</strong> Trước khi áp dụng rule mới, MDP thực hiện truy vấn để rà soát các giao dịch cũ đang chưa được xử lý dứt điểm (Ví dụ: Các giao dịch đang mang trạng thái <em>&lt;Chờ xếp lô&gt;</em> của cơ chế Batch cũ).</p>
                                
                                <p><strong>Bước 3: Xử lý chuyển tiếp (Transition Logic).</strong> MDP áp dụng nguyên tắc phân tách dòng chảy dữ liệu:
                                    <ul class="list-disc pl-5 mt-1 space-y-1 text-[13px] text-gray-600">
                                        <li><strong>Đối với Giao dịch Cũ (Phát sinh trước thời điểm đổi):</strong> Tiếp tục bảo lưu theo cơ chế cũ. Vận hành có thể sử dụng nút <em>[Chạy lô thủ công]</em> để gom nhóm và hạch toán dứt điểm các giao dịch này.</li>
                                        <li><strong>Đối với Giao dịch Mới (Phát sinh sau thời điểm đổi):</strong> Lập tức tuân thủ theo cơ chế thu phí mới (Ví dụ: Bắt đầu thu Real-time tức thì).</li>
                                    </ul>
                                </p>
                                
                                <p><strong>Bước 4: Cập nhật và Phân quyền.</strong> Hệ thống ghi đè cấu hình mới, vô hiệu hóa các tiến trình (cronjob) của cấu hình cũ đối với Merchant này (như hủy lịch chạy Cut-off time nếu đổi sang Real-time) và lưu lại vết Audit Log.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `,
    },
    ,
    {
            id: "step-reconciliation",
            title: "4. Hướng dẫn: Vận hành Thu phí & Đối soát",
            content: `
                <!-- Đường dẫn -->
                <div class="bg-gray-50 border border-gray-200 rounded-sm p-3 mb-6 inline-flex items-center gap-2 text-[14px] text-gray-700 shadow-sm">
                    <i data-lucide="map-pin" class="w-4 h-4 text-gray-500"></i>
                    <strong>Đường dẫn:</strong> Quản lý dịch vụ <i data-lucide="chevron-right" class="w-3 h-3 text-gray-400"></i> Thu phí & Đối soát
                </div>
                <p>Màn hình <strong>Thu phí và đối soát</strong> là công cụ chuyên trách hỗ trợ Kế toán theo dõi tổng quan trạng thái thu phí dịch vụ. Với thiết kế theo tiêu chuẩn Master-Detail (Tổng quan ngày -> Chi tiết Merchant), hệ thống tối ưu hóa khả năng truy vết (drill-down) và đối chiếu số liệu đối soát.</p>
                <h3 class="mt-10 mb-4">Sơ đồ luồng Nghiệp vụ Vận hành Thu phí & Đối soát</h3>
                
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 mt-4 mb-8">
                    <img src="autoReconciliation_diagram.png" alt="Sequence Diagram Cấu hình" class="w-full object-contain max-h-[450px] cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02] bg-white" onclick="openDiagramModal('autoReconciliation_diagram.png')">
                    <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('autoReconciliation_diagram.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to biểu đồ
                        </button>
                    </div>
                </div>
                <h3 class="mt-10 mb-4">Diễn giải chi tiết Luồng Đồng bộ Dữ liệu</h3>
                <p>Luồng xử lý đồng bộ dữ liệu giữa các phân hệ (Màn hình MDP, Hệ thống MDP, Core Banking, và Tài khoản Merchant) được thực hiện theo các bước cụ thể như sau:</p>

                <div class="space-y-6 mt-6 mb-8">
                    <div class="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden">
                        <div class="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                            <i data-lucide="zap" class="w-5 h-5 text-slate-600"></i>
                            <h4 class="font-bold text-slate-800 text-[14px] m-0">Kịch bản 1: Cơ chế Thu Tức thì (Real-time)</h4>
                        </div>
                        <div class="p-5">
                            <div class="space-y-4 text-[14px] text-gray-700">
                                <p><strong>Bước 1: Ghi nhận giao dịch.</strong> Ngay khi hệ thống tiếp nhận giao dịch thanh toán QR thành công từ BVBank, MDP sẽ tự động khởi tạo lệnh và gọi API sang Core Banking để yêu cầu thu phí tức thì.</p>
                                
                                <p><strong>Bước 2: Xử lý giao dịch tại Core Banking.</strong> Core Bank tiến hành kiểm tra số dư hiện tại của tài khoản Merchant. Trường hợp số dư khả dụng lớn hơn hoặc bằng mức phí cần thu, hệ thống hạch toán trừ đủ phí. Trường hợp số dư không đủ, hệ thống tiến hành hạch toán thu một phần tối đa theo số dư khả dụng hiện có và gửi phản hồi trạng thái giao dịch về lại cho MDP.</p>
                                
                                <p><strong>Bước 3: Đồng bộ dữ liệu.</strong> Dựa trên kết quả phản hồi từ BVBank, hệ thống MDP cập nhật trạng thái tương ứng (Thành công hoặc Thu 1 phần kèm ghi nhận khoản nợ phí) vào màn hình <em>Phân bổ Merchant (Detail)</em>. Dữ liệu này đồng thời được cuộn (Roll-up) để cập nhật tổng số liệu trên <em>Quản lý Lô (Master)</em> của ngày hạch toán.</p>
                                
                                <p><strong>Bước 4: Cập nhật màn hình Đối soát.</strong> Hệ thống ánh xạ kết quả xử lý về màn hình <em>Giao dịch QR</em> gốc, cập nhật cột Đối soát thành trạng thái "Đã thu" hoặc "Nợ phí" để Kế toán dễ dàng theo dõi.</p>
                            </div>
                        </div>
                    </div>

                    <div class="border border-slate-200 bg-white rounded-md shadow-sm overflow-hidden">
                        <div class="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                            <i data-lucide="layers" class="w-5 h-5 text-slate-600"></i>
                            <h4 class="font-bold text-slate-800 text-[14px] m-0">Kịch bản 2: Cơ chế Thu theo Lô (Batch) và FIFO</h4>
                        </div>
                        <div class="p-5">
                            <div class="space-y-4 text-[14px] text-gray-700">
                                <p><strong>Bước 1: Ghi nhận trạng thái chờ.</strong> Các giao dịch phát sinh trong ngày được hệ thống ghi nhận và gắn trạng thái "Chờ xếp lô" tại cột Đối soát trên màn hình <em>Giao dịch QR</em>.</p>
                                
                                <p><strong>Bước 2: Kích hoạt tiến trình thu phí.</strong> Tới thời điểm Cut-off time định kỳ (ví dụ: 17:00), tiến trình tự động của MDP bắt đầu quét tập dữ liệu chờ. Hệ thống thực hiện truy vấn Thông tin thu phí theoe ngày để kiểm tra các khoản nợ phí từ kỳ trước của Merchant. Nếu có, khoản nợ này sẽ được áp dụng nguyên tắc FIFO, ưu tiên đưa vào dòng đầu tiên của Lô thu phí mới.</p>
                                
                                <p><strong>Bước 3: Đóng gói và gửi Lô (Batch).</strong> MDP tiến hành gom nhóm các giao dịch theo từng Merchant, tạo mã Lô định danh (Ví dụ: QR-200426-0000009) và khởi tạo bản ghi Thông tin thu phí theo ngày với trạng thái "Đang xử lý". File Lô dữ liệu tổng hợp sau đó được gửi sang Core Banking thông qua API.</p>
                                
                                <p><strong>Bước 4: Hạch toán tại Core Banking.</strong> Core Bank tiếp nhận và bóc tách file Lô, thực hiện hạch toán trừ tiền tuần tự trên từng tài khoản Merchant tương tự nguyên tắc kiểm tra số dư ở luồng Real-time. Sau khi hoàn tất tiến trình, Bank trả file kết quả tổng hợp về cho MDP.</p>
                                
                                <p><strong>Bước 5: Đồng bộ thông tin.</strong> MDP tiếp nhận file kết quả, cập nhật trạng thái hạch toán cuối cùng (Thành công / Thu 1 phần) cho từng Merchant tại màn hình <em>Detail</em> và tổng hợp số liệu tổng lên Thông tin thu phí</em>. Cuối cùng, hệ thống ánh xạ mã Lô tương ứng vào cột Đối soát của các giao dịch gốc trên màn hình <em>Giao dịch QR</em>, kết thúc phiên làm việc.</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <h3 class="mt-8 mb-4">Màn hình Tổng quan: Quản lý Lô Đối soát</h3>
                <p>Đây là màn hình tổng quan trạng thái thu phí theo ngày, với số liệu tổng hợp từ tất cả phí của merchant sử dụng dịch vụ phát sinh trong ngày thống kê. Bao gồm các thông tin về tổng phí thu, phí đã thu và phí chưa thu và trạng thái thu tương ứng.</p>

                <!-- Image: Master Ledger -->
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 my-6">
                    <img src="reconciliation-01.png" alt="Màn hình Tổng quan Sổ cái" class="w-full object-contain cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.01] bg-white" onclick="openDiagramModal('reconciliation-01.png')">
                    <div class="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('reconciliation-01.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to ảnh
                        </button>
                    </div>
                </div>
                <div class="mt-6 mb-8 bg-blue-50 border-l-4 border-[#1f2b7b] p-4 rounded-r-md shadow-sm">
                    <div class="flex items-start gap-3">
                        <i data-lucide="info" class="w-5 h-5 text-[#1f2b7b] mt-0.5 shrink-0"></i>
                        <div>
                            <h4 class="font-bold text-[#1f2b7b] text-[14px] mb-1">Quy tắc hiển thị: Nút [Chạy lô thủ công]</h4>
                            <p class="text-[14px] text-gray-700 leading-relaxed mb-2">
                                Tính năng này chỉ hiển thị khả dụng trên giao diện khi hệ thống phát hiện tồn tại <strong>Ngày đối soát có Tổng Phí chưa thu > 0</strong>   .
                            </p>
                            <div class="bg-white border border-blue-100 rounded p-2 text-[13px] text-gray-600 inline-block">
                                <span class="font-semibold text-gray-800"><i data-lucide="alert-circle" class="w-3.5 h-3.5 inline text-orange-500 mb-0.5"></i> Lưu ý nghiệp vụ:</span> Nút này vẫn duy trì trạng thái khả dụng để Kế toán xử lý truy thu nợ đọng cũ, ngay cả khi cấu hình hiện tại của hệ thống đã được chuyển đổi sang cơ chế thu phí <strong>Real-time</strong>.
                            </div>
                        </div>
                    </div>
                </div>

                <h3 class="mt-10 mb-4">Màn hình Chi tiết: Danh sách thu phí theo Batch theo từng merchant</h3>
                <p>Khi Kế toán click <strong>[Xem chi tiết]</strong> vào một ngày cụ thể (VD: 18/04/2026), hệ thống sẽ bóc tách dòng tiền xuống từng Merchant.</p>

                <!-- Image: Detail Hybrid Day Ledger -->
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 my-6">
                    <img src="reconciliation-02.png" alt="Màn hình Chi tiết Merchant Ngày giao thời" class="w-full object-contain cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.01] bg-white" onclick="openDiagramModal('reconciliation-02.png')">
                    <div class="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('reconciliation-02.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to ảnh
                        </button>
                    </div>
                </div>

                <div class="mt-6 mb-8 bg-blue-50 border-l-4 border-[#1f2b7b] p-4 rounded-r-md shadow-sm">
                    <div class="flex items-start gap-3">
                        <i data-lucide="info" class="w-5 h-5 text-[#1f2b7b] mt-0.5 shrink-0"></i>
                        <div>
                            <h4 class="font-bold text-[#1f2b7b] text-[14px] mb-1">Cách phân tích số liệu trên bảng:</h4>
                            <ul class="list-disc ml-5 space-y-1.5 mb-0 text-gray-700">
                                <li><strong>Dòng Highlands Coffee:</strong> Báo hiệu đây là một Merchant nằm trong tâm điểm của ngày chuyển giao (Có 2 cơ chế thu phí: Theo lô & Real-time).</li>
                                <li><strong>Dòng Shopee:</strong> Là một Merchant thuần Real-time và đã thu thành công.</li>
                                <li><strong>Dòng Ministop:</strong> Mặc dù hệ thống đã cố gắng <em>"Tự động thu"</em> (cơ chế Real-time), nhưng có lỗi phát sinh chưa thu được, khoản phí này chưa được gạch nợ. Hệ thống lưu thông tin <strong>Nợ phí 45.000 đ</strong> và báo trạng thái <strong>Thu 1 phần</strong>.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                
                </div> <div class="mt-8 flex flex-col items-center justify-center bg-gray-50 border border-gray-200 rounded-sm p-8 text-center shadow-sm">
                    <div class="w-12 h-12 bg-blue-100 text-[#1f2b7b] rounded-full flex items-center justify-center mb-3">
                        <i data-lucide="monitor-play" class="w-6 h-6"></i>
                    </div>
                    <h4 class="font-bold text-gray-900 text-[16px] mb-2">Xem mô phỏng dòng chảy dữ liệu của nghiệp vụ thu phí tự động</h4>
                    <p class="text-[14px] text-gray-600 mb-5 max-w-lg leading-relaxed">MÔ phỏng cách dữ liệu chuyển từ Giao dịch QR xuống Thông tin thu phí và Phân bổ Merchant xuyên suốt giữa UI và Hệ thống xử lý.</p>
                    <a href="full-stack-stimulation.html" target="_blank" class="bg-[#1f2b7b] text-white px-6 py-2.5 rounded-[3px] text-[13px] font-bold hover:bg-[#2a3a9f] transition-colors shadow-sm flex items-center gap-2">
                        Mở bản Mô phỏng toàn cảnh <i data-lucide="external-link" class="w-4 h-4"></i>
                    </a>
                </div>
            `
    },
    {
      id: "step-error",
      title: "5. Hướng dẫn: Xử lý Giao dịch lỗi (Exceptions)",
      content: `
                <p>Hệ thống tự động tách riêng các giao dịch Real-time chưa thu phí ở một Tab riêng biệt: <strong>Lỗi Real-time (Ngoại lệ)</strong>.</p>
                <p>Nếu trong ngày có giao dịch lỗi, màn hình "Chi tiết theo Merchant" sẽ tự động hiển thị số tiền nợ phí tương ứng của merchant đó theo từng giao dịch. Để xử lý, kế toán chỉ việc vào tab Ngoại lệ và ấn nút <strong>Truy thu ngay</strong> để thu cho một giao dịch hoặc <strong>Truy thu tất cả</strong> để chạy lại cho toàn bộ giao dịch.</p>
                <!-- Image: Detail Hybrid Day Ledger -->
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 my-6">
                    <img src="reconciliation-03.png" alt="Màn hình Chi tiết Merchant Ngày giao thời" class="w-full object-contain cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.01] bg-white" onclick="openDiagramModal('reconciliation-03.png')">
                    <div class="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('reconciliation-03.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to ảnh
                        </button>
                    </div>
                </div>
            `,
    },
    {
      id: "step-qr-screen",
      title: "6. Hướng dẫn: Xem Giao dịch QR",
      content: `
                
                <!-- Đường dẫn -->
                <div class="bg-gray-50 border border-gray-200 rounded-sm p-3 mb-6 inline-flex items-center gap-2 text-[14px] text-gray-700 shadow-sm">
                    <i data-lucide="map-pin" class="w-4 h-4 text-gray-500"></i>
                    <strong>Đường dẫn:</strong> Giao dịch <i data-lucide="chevron-right" class="w-3 h-3 text-gray-400"></i> Giao dịch QR
                </div>
                <p>Màn hình <strong>Giao dịch QR</strong> đã được nâng cấp. Cột cũ (Trạng thái thu phí) được thay thế bằng cột <strong>Đối soát phí</strong> để thể hiện tính đa dạng của hệ thống mới.</p>
                <ul class="list-disc ml-5 mb-4">
                    <li>Nếu là giao dịch <strong>Chuyển khoản</strong>: Hiển thị <em>"Không thu"</em>.</li>
                    <li>Nếu thu <strong>Batch</strong>: Hiển thị trạng thái "Chờ xếp lô" hoặc Mã lô (khi đã tổng hợp).</li>
                    <li>Nếu thu <strong>Real-time</strong>: Hiển thị <span class="text-[#15803d] font-bold">Đã thu</span> hoặc <span class="text-[#dc3545] font-bold">Lỗi thu</span>.</li>
                </ul>
                <div class="relative border border-gray-200 rounded-sm shadow-sm overflow-hidden group bg-gray-50 mt-4 mb-8">
                    <img src="qr-trans.png" alt="Sequence Diagram Cấu hình" class="w-full object-contain max-h-[450px] cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02] bg-white" onclick="openDiagramModal('qr-trans.png')">
                    
                    <div class="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-zoom-in" onclick="openDiagramModal('qr-trans.png')">
                        <button class="bg-white text-[#1f2b7b] px-5 py-2.5 rounded-sm font-semibold flex items-center gap-2 shadow-lg transform transition hover:scale-105">
                            <i data-lucide="zoom-in" class="w-5 h-5"></i> Phóng to biểu đồ
                        </button>
                    </div>
                </div>

                
            `,
    },
    {
      id: "edge-cases",
      title: "7. Trường hợp đặc biệt",
      content: `
                <div class="danger-box mb-6">
                    <i data-lucide="shield-alert" class="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5"></i>
                    <div>
                        <h4 class="font-semibold text-red-900 mb-1">Khi nào được dùng Import File (Excel)?</h4>
                        <p class="text-red-800 text-[14px] mb-2">Chức năng Import file tại màn hình Giao dịch QR được thiết kế đóng vai trò như một cơ chế dự phòng, hoạt động theo các nguyên tắc sau:</p>
                        <ul class="list-disc ml-5 mb-0 text-red-800 text-[14px]">
                            <li><strong>Được phép:</strong> Import để chốt công nợ cho các giao dịch lịch sử (phát sinh trước ngày Go-live tính năng tự động).</li>
                            <li><strong>Bị chặn:</strong> File import sẽ từ chối ghi đè lên các giao dịch QR đang ở trạng thái Thành công.</li>
                            
                        </ul>
                    </div>
                </div>
            `,
    },
    {
      id: "faq",
      title: "8. Câu hỏi thường gặp (FAQ)",
      content: `
                <div class="space-y-4">
                    <div class="border border-gray-200 rounded-sm p-4 bg-white">
                        <h4 class="font-bold text-gray-900 text-[15px] mb-1">Q: Tại sao tôi không thể chọn đổi sang cơ chế Real-time ngay trong ngày hôm nay?</h4>
                        <p class="text-gray-600 text-[14px] mb-0"><strong>A:</strong> Để tránh việc sổ sách trong cùng 1 ngày bị chia rẽ (nửa đầu ngày thu Batch, nửa sau thu RT), hệ thống chỉ cho phép cấu hình đổi cơ chế có hiệu lực vào lúc 00:00 của ngày tương lai.</p>
                    </div>
                    <div class="border border-gray-200 rounded-sm p-4 bg-white">
                        <h4 class="font-bold text-gray-900 text-[15px] mb-1">Q: Tôi đã cấu hình Real-time, tại sao nút "Chạy lô thủ công" vẫn hiện lên?</h4>
                        <p class="text-gray-600 text-[14px] mb-0"><strong>A:</strong> Giao diện hành động của hệ thống là Độc lập (Data-driven). Nút "Chạy lô" hiện lên vì hệ thống phát hiện có các giao dịch Batch của ngày hôm trước đang bị kẹt. Kế toán vẫn có quyền bấm chạy lô để thu phí dù hệ thống hiện tại đã là Real-time.</p>
                    </div>
                    <div class="border border-gray-200 rounded-sm p-4 bg-white">
                        <h4 class="font-bold text-gray-900 text-[15px] mb-1">Q: Mã Lô tối đa có thể tạo trong ngày là bao nhiêu?</h4>
                        <p class="text-gray-600 text-[14px] mb-0"><strong>A:</strong> Mã lô sử dụng cấu trúc chuỗi tuần tự với 7 số đệm (Ví dụ: QR-180426-0000001). Cấu trúc này cho phép tạo tối đa gần 10 triệu Mã lô mỗi ngày mà không bị tràn (Overflow), đảm bảo hệ thống có thể mở rộng (Scale).</p>
                    </div>
                </div>
            `,
    },
  ],
};

// ==========================================
// 🚀 LOGIC RENDER & INTERACTION (DO NOT EDIT)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const contentContainer = document.getElementById("content-container");
  const tocContainer = document.getElementById("toc");
  const lastUpdatedLabel = document.getElementById("last-updated");

  if (lastUpdatedLabel)
    lastUpdatedLabel.textContent = `Cập nhật lần cuối: ${docData.lastUpdated}`;
  if (document.getElementById("main-title"))
    document.getElementById("main-title").textContent = docData.title;

  // 1. Render Main Content & TOC
  let htmlContent = "";
  let tocHtml = "";

  docData.sections.forEach((section) => {
    htmlContent += `
            <section id="${section.id}" class="mb-16 scroll-mt-24">
                <h2 class="text-[1.6rem] font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">${section.title}</h2>
                <div class="prose prose-blue max-w-none text-gray-700">
                    ${section.content}
                </div>
            </section>
        `;
    tocHtml += `<a href="#${section.id}" class="toc-link">${section.title.split(". ")[1] || section.title}</a>`;
  });

  if (contentContainer) contentContainer.innerHTML = htmlContent;
  if (tocContainer) tocContainer.innerHTML = tocHtml;

  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. ScrollSpy (Intersection Observer)
  const tocLinks = document.querySelectorAll(".toc-link");
  const sections = Array.from(tocLinks)
    .map((link) =>
      document.getElementById(link.getAttribute("href").substring(1)),
    )
    .filter(Boolean);

  const observerOptions = {
    root: null,
    rootMargin: "-100px 0px -60% 0px",
    threshold: 0,
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        tocLinks.forEach((link) => link.classList.remove("active"));
        const activeLink = document.querySelector(
          `.toc-link[href="#${entry.target.id}"]`,
        );
        if (activeLink) activeLink.classList.add("active");
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // 3. Smooth Scroll
  tocLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const y =
          targetElement.getBoundingClientRect().top + window.pageYOffset - 90;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });

// 4. Inject Advanced Full-screen Image Modal to Body
    const modalHtml = `
        <div id="image-modal" class="fixed inset-0 bg-slate-900 bg-opacity-95 z-[100] hidden items-center justify-center transition-opacity duration-300 opacity-0 overflow-hidden">
            
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-slate-800 border border-slate-700 px-6 py-3 rounded-full z-[110] shadow-2xl">
                <button onclick="zoomModal(-0.15)" class="text-white hover:text-blue-400 transition" title="Thu nhỏ"><i data-lucide="zoom-out" class="w-5 h-5"></i></button>
                <div class="w-px h-5 bg-slate-600"></div>
                <span id="zoom-level" class="text-slate-300 text-xs font-bold font-mono w-10 text-center">100%</span>
                <div class="w-px h-5 bg-slate-600"></div>
                <button onclick="zoomModal(0.15)" class="text-white hover:text-blue-400 transition" title="Phóng to"><i data-lucide="zoom-in" class="w-5 h-5"></i></button>
                <div class="w-px h-5 bg-slate-600"></div>
                <button onclick="resetZoom()" class="text-white hover:text-blue-400 transition flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" title="Khôi phục"><i data-lucide="rotate-ccw" class="w-4 h-4"></i> Đặt lại</button>
            </div>

            <button onclick="closeDiagramModal()" class="absolute top-6 right-6 text-white hover:text-red-400 transition bg-slate-800 border border-slate-700 rounded-full p-2.5 z-[110] shadow-lg">
                <i data-lucide="x" class="w-5 h-5"></i>
            </button>

            <div id="modal-img-container" class="relative w-full h-full flex items-center justify-center">
                <img id="modal-image" src="" class="max-w-[90vw] max-h-[90vh] object-contain rounded shadow-2xl cursor-grab" draggable="false">
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    if (window.lucide) { lucide.createIcons(); }
    
    // Khởi tạo các sự kiện Drag & Zoom 1 lần duy nhất
    initAdvancedImageViewer();
});

// ==========================================
// 🔍 ADVANCED IMAGE VIEWER LOGIC (ZOOM & PAN)
// ==========================================
let currentZoom = 1;
let isDragging = false;
let startX = 0, startY = 0;
let translateX = 0, translateY = 0;

window.openDiagramModal = function(imageSrc) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');
    
    // Reset state when opening
    currentZoom = 1; translateX = 0; translateY = 0;
    
    modalImg.src = imageSrc;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    // Khôi phục transition chuẩn khi mới mở
    modalImg.style.transition = 'transform 0.15s ease-out';
    updateImageTransform();
    
    setTimeout(() => { modal.classList.remove('opacity-0'); }, 10);
};

window.closeDiagramModal = function() {
    const modal = document.getElementById('image-modal');
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
};

window.zoomModal = function(delta) {
    currentZoom += delta;
    currentZoom = Math.min(Math.max(0.5, currentZoom), 5); // Giới hạn từ 0.5x đến 5x
    updateImageTransform();
};

window.resetZoom = function() {
    currentZoom = 1; translateX = 0; translateY = 0;
    const modalImg = document.getElementById('modal-image');
    if(modalImg) modalImg.style.transition = 'transform 0.2s ease-out';
    updateImageTransform();
};

function updateImageTransform() {
    const modalImg = document.getElementById('modal-image');
    if (modalImg) {
        document.getElementById('zoom-level').innerText = Math.round(currentZoom * 100) + '%';
        modalImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${currentZoom})`;
    }
}

function initAdvancedImageViewer() {
    const modalImg = document.getElementById('modal-image');
    const modal = document.getElementById('image-modal');
    
    if (!modalImg || !modal) return;

    // 1. Chặn dứt điểm hành vi "Kéo mờ" ảnh mặc định của trình duyệt
    modalImg.addEventListener('dragstart', (e) => e.preventDefault());

    // 2. Bắt đầu bấm chuột xuống
    modalImg.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return; // Chỉ cho phép chuột trái
        e.preventDefault(); 
        isDragging = true;
        
        // Tắt transition ngay lập tức để ảnh bám dính vào chuột (không bị trễ)
        modalImg.style.transition = 'none';
        modalImg.style.cursor = 'grabbing';
        
        startX = e.clientX - translateX;
        startY = e.clientY - translateY;
    });

    // 3. Quá trình kéo chuột (Gắn vào document để kéo nhanh không bị tuột)
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        translateX = e.clientX - startX;
        translateY = e.clientY - startY;
        updateImageTransform();
    });

    // 4. Nhả chuột ra
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            modalImg.style.transition = 'transform 0.15s ease-out'; // Bật lại độ mượt
            modalImg.style.cursor = 'grab';
        }
    });

    // 5. Lăn chuột để Zoom ngay tại chỗ
    modal.addEventListener('wheel', (e) => {
        if (!modal.classList.contains('hidden') && (e.target === modalImg || e.target.id === 'modal-img-container')) {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.15 : 0.15;
            window.zoomModal(delta);
        }
    }, { passive: false });
}

// Global functions for Image Modal
window.openDiagramModal = function (imageSrc) {
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-image");
  modalImg.src = imageSrc;
  modal.classList.remove("hidden");
  modal.classList.add("flex");

  // Trigger animation
  setTimeout(() => {
    modal.classList.remove("opacity-0");
    modalImg.classList.remove("scale-95");
    modalImg.classList.add("scale-100");
  }, 10);
};

window.closeDiagramModal = function () {
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-image");

  modal.classList.add("opacity-0");
  modalImg.classList.remove("scale-100");
  modalImg.classList.add("scale-95");

  setTimeout(() => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }, 200);
};
// ==========================================
// 🎮 INTERACTIVE SIMULATOR LOGIC (GLOBAL)
// ==========================================
window.startSyncSim = async function() {
    const slp = ms => new Promise(r => setTimeout(r, ms));
    const fmt = amt => new Intl.NumberFormat("vi-VN").format(amt);
    
    // DOMs
    const btn = document.getElementById('sim-btn-start');
    const nar = document.getElementById('sim-narrator');
    const bQr = document.getElementById('sim-qr-body');
    const bMs = document.getElementById('sim-master-body');
    const bDt = document.getElementById('sim-detail-body');
    
    const uiSec = document.getElementById('sim-ui');
    const beSec = document.getElementById('sim-be');
    
    const nMdp = document.getElementById('be-n-mdp'), lMdp = document.getElementById('be-l-mdp');
    const nBnk = document.getElementById('be-n-bank'), lBnk = document.getElementById('be-l-bank');
    const p1 = document.getElementById('sim-p1'), l1 = document.getElementById('lbl-p1');
    const p2 = document.getElementById('sim-p2'), l2 = document.getElementById('lbl-p2');
    
    const wHl = document.getElementById('sw-hl'), bHl = document.getElementById('sb-hl'), dHl = document.getElementById('sd-hl');
    const wMs = document.getElementById('sw-ms'), bMsBal = document.getElementById('sb-ms'), dMs = document.getElementById('sd-ms');

    // Helpers
    const say = (msg) => { nar.style.opacity=0; setTimeout(()=>{nar.innerText=`> ${msg}`; nar.style.opacity=1;}, 200); };
    const foc = (t) => {
        uiSec.className = `sim-sec flex gap-3 h-[240px] bg-transparent ${t==='ui'||t==='all'?'sim-f-act':'sim-f-dim'}`;
        beSec.className = `sim-sec flex flex-col bg-slate-900 shadow-inner border border-slate-700 flex-1 rounded-md ${t==='be'||t==='all'?'sim-f-act':'sim-f-dim'}`;
    };
    const setNode = (n, l, txt, col) => {
        l.innerText = txt; n.style.borderColor = col; n.style.boxShadow = `0 0 15px ${col}50`;
        setTimeout(() => { n.style.borderColor = '#475569'; n.style.boxShadow = 'none'; }, 1500);
    };
    const setPipe = (p, act, dir='fwd', col) => {
        p.className = 'sim-pipe'; 
        if(act) { p.style.setProperty('--p-color', col); p.classList.add(dir==='fwd'?'p-fwd':'p-bwd'); }
    };
    const flash = (id, html) => {
        const el = document.getElementById(id); if(!el) return;
        el.innerHTML = html; el.parentElement.classList.remove('sim-flash');
        void el.parentElement.offsetWidth; el.parentElement.classList.add('sim-flash');
    };

    // Initialize
    btn.disabled = true; btn.classList.add('opacity-50');
    bQr.innerHTML=''; bMs.innerHTML=''; bDt.innerHTML='';
    bHl.innerText="100k"; bMsBal.innerText="20k";
    bHl.className="text-[11px] font-black text-emerald-400"; bMsBal.className="text-[11px] font-black text-emerald-400";
    document.getElementById('sim-be-st').innerText = "Đang chạy";

    // 1. UI: Giao dịch QR
    foc('ui'); say("[UI] Ghi nhận Giao dịch QR mới...");
    setNode(nMdp, lMdp, "Nhận Data", "#60a5fa");
    
    bQr.innerHTML += `<tr class="sim-row-enter"><td class="font-bold text-[#1f2b7b]">INV-1</td><td>Highlands</td><td class="text-right text-[#b91c1c]">60.000</td><td id="sq-1" class="text-center"><span class="sim-badge sim-badge-pending">Chờ lô</span></td></tr>`; await slp(800);
    bQr.innerHTML += `<tr class="sim-row-enter"><td class="font-bold text-[#1f2b7b]">INV-2</td><td>Ministop</td><td class="text-right text-[#b91c1c]">50.000</td><td id="sq-2" class="text-center"><span class="sim-badge sim-badge-pending">Chờ lô</span></td></tr>`; await slp(1500);

    // 2. UI: Gom lô
    say("[UI] Tới giờ Cut-off. Khởi tạo Lô trên Sổ cái Master & Detail.");
    setNode(nMdp, lMdp, "Đóng gói Lô", "#60a5fa");
    bMs.innerHTML = `<tr class="sim-row-enter"><td class="font-bold text-[#1f2b7b]">20/04</td><td class="text-right">110.000</td><td id="sm-d" class="text-right font-bold text-[#b91c1c]">0</td><td id="sm-s" class="text-center"><span class="sim-badge sim-badge-processing">Xử lý</span></td></tr>`;
    bDt.innerHTML += `<tr class="sim-row-enter"><td class="font-bold">Highlands</td><td class="font-bold text-[#1f2b7b]">QR-001</td><td class="text-right font-bold">60.000</td><td id="sd-d1" class="text-right font-bold text-[#b91c1c]">0</td><td id="sd-s1" class="text-center"><span class="sim-badge sim-badge-processing">Xử lý</span></td></tr>`; await slp(500);
    bDt.innerHTML += `<tr class="sim-row-enter"><td class="font-bold">Ministop</td><td class="font-bold text-[#1f2b7b]">QR-002</td><td class="text-right font-bold">50.000</td><td id="sd-d2" class="text-right font-bold text-[#b91c1c]">0</td><td id="sd-s2" class="text-center"><span class="sim-badge sim-badge-processing">Xử lý</span></td></tr>`;
    
    flash('sq-1', `<span class="sim-badge sim-badge-processing">Đang xếp lô</span>`); flash('sq-2', `<span class="sim-badge sim-badge-processing">Đang xếp lô</span>`);
    await slp(2000);

    // 3. BE: Send API
    foc('be'); say("[Backend] Chuyển xuống Server. Truyền Lô dữ liệu sang Core Bank...");
    l1.innerText="GỬI FILE LÔ"; l1.className="text-[8px] font-bold text-blue-400"; setPipe(p1, true, 'fwd', '#60a5fa');
    await slp(1800); setPipe(p1, false);
    setNode(nBnk, lBnk, "Bóc tách Lô", "#34d399"); await slp(1500);

    // 4. BE: Bank Process Highlands
    say("[Backend] Bank xử lý tuần tự: Trừ Ví Highlands (60.000đ)");
    l2.innerText="TRỪ VÍ HL"; l2.className="text-[8px] font-bold text-orange-400"; setPipe(p2, true, 'fwd', '#fb923c');
    await slp(1200); setPipe(p2, false);

    wHl.classList.add('sim-shake', 'border-red-400'); dHl.classList.add('sim-float-act'); bHl.innerText="40k";
    await slp(1000); dHl.classList.remove('sim-float-act'); wHl.classList.remove('sim-shake', 'border-red-400');
    
    say("[Backend] Nhánh 1 OK. Trả kết quả Highlands về Bank.");
    l2.innerText="HL: OK"; l2.className="text-[8px] font-bold text-emerald-400"; setPipe(p2, true, 'bwd', '#34d399');
    await slp(1000); setPipe(p2, false); setNode(nBnk, lBnk, "Ghi nhận HL", "#34d399"); await slp(1500);

    // 5. BE: Bank Process Ministop
    say("[Backend] Bank xử lý nhánh 2: Trừ Ví Ministop (50.000đ)");
    l2.innerText="TRỪ VÍ MS"; l2.className="text-[8px] font-bold text-orange-400"; setPipe(p2, true, 'fwd', '#fb923c');
    await slp(1200); setPipe(p2, false);

    wMs.classList.add('sim-shake', 'border-red-400', 'bg-red-900'); dMs.classList.add('sim-float-act'); bMsBal.innerText="0k"; bMsBal.className="text-[11px] font-black text-red-400";
    await slp(1000); dMs.classList.remove('sim-float-act'); wMs.classList.remove('sim-shake', 'border-red-400', 'bg-red-900');

    say("[Backend] Ministop thiếu tiền. Báo Lỗi về Bank.");
    l2.innerText="MS: LỖI"; l2.className="text-[8px] font-bold text-red-400"; setPipe(p2, true, 'bwd', '#f87171');
    await slp(1000); setPipe(p2, false); setNode(nBnk, lBnk, "Ghi nhận Lỗi MS", "#f87171"); await slp(1500);

    // 6. BE: Return MDP
    say("[Backend] Bank tổng hợp kết quả gửi trả MDP.");
    l1.innerText="TRẢ KẾT QUẢ"; l1.className="text-[8px] font-bold text-emerald-400"; setPipe(p1, true, 'bwd', '#34d399');
    await slp(1500); setPipe(p1, false);
    setNode(nMdp, lMdp, "Kích hoạt Webhook!", "#60a5fa"); await slp(1000);

    // 7. UI: Webhook Sync
    foc('all'); say("[UI Sync] Giao diện nhận Webhook: Chớp nháy cập nhật đồng loạt!");
    
    flash('sd-s1', `<span class="sim-badge sim-badge-success">Thành công</span>`); await slp(800);
    flash('sd-d2', `30.000`); flash('sd-s2', `<span class="sim-badge sim-badge-partial">Thu 1 phần</span>`); await slp(1000);
    
    say("[UI Sync] Roll-up số liệu Lên Master và Map Mã Lô về Giao dịch QR gốc...");
    flash('sm-d', `30.000`); flash('sm-s', `<span class="sim-badge sim-badge-partial">Thu 1 phần</span>`); await slp(800);
    
    // Yêu cầu: Ghi mã lô
    flash('sq-1', `<span class="font-bold text-[#15803d]">QR-001</span>`); await slp(500);
    flash('sq-2', `<span class="font-bold text-[#1f2b7b] block">QR-002</span><span class="text-[8px] text-red-500 font-bold">Nợ phí</span>`);
    
    await slp(2000);
    say("🎉 Hoàn tất! Nhúng thành công vào tài liệu.");
    document.getElementById('sim-be-st').innerText = "Tạm nghỉ";
    foc('none'); btn.disabled = false; btn.classList.remove('opacity-50'); btn.innerHTML = 'Chạy lại luồng';
    lucide.createIcons();
}
// 5. Inject Floating Main CTA Button (System Access)
    const mainCtaHtml = `
        <a href="reconciliation.html" target="_blank" class="fixed bottom-8 right-8 z-[90] bg-[#1f2b7b] text-white px-5 py-3 rounded-full shadow-[0_8px_30px_rgb(31,43,123,0.3)] hover:bg-[#2a3a9f] hover:-translate-y-1 hover:shadow-[0_10px_40px_rgb(31,43,123,0.4)] transition-all duration-300 flex items-center justify-center gap-2 border border-blue-800 group" title="Mở màn hình hệ thống gốc">
            <i data-lucide="app-window" class="w-5 h-5 text-blue-200 group-hover:text-white transition-colors"></i>
            <span class="text-[13px] font-bold tracking-wide uppercase">
                Trải nghiệm Hệ thống
            </span>
            <i data-lucide="arrow-up-right" class="w-4 h-4 text-blue-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
        </a>
    `;
    document.body.insertAdjacentHTML('beforeend', mainCtaHtml);
    if (window.lucide) { lucide.createIcons(); }