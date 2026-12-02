import Tr from '@/components/i18n/Tr';

// Hiển thị ngay khi bấm chuyển trang (trong lúc chờ nội dung trang mới từ server):
// thanh tiến trình mảnh trên cùng + khoảng trống giữ chỗ để chân trang không nhảy lên.
// Next cũng prefetch sẵn khung này cho các link đang hiện trên màn hình.
export default function Loading() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="route-loading-bar" />
      <span className="sr-only"><Tr k="common.loading" /></span>
    </div>
  );
}
