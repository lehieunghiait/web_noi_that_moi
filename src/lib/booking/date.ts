/**
 * Ngày "YYYY-MM-DD" theo giờ ĐỊA PHƯƠNG của `d` (ngày khách nhìn thấy trên lịch).
 * Không dùng d.toISOString(): hàm đó đổi sang UTC, nên ở Việt Nam (UTC+7) nửa đêm địa phương
 * thành 17:00 ngày hôm trước → lịch hẹn bị lưu sớm 1 ngày.
 */
export function localIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
