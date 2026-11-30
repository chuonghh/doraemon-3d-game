# Doraemon: Cuộc săn Dorayaki

Game phiêu lưu 3D chạy trực tiếp trên trình duyệt. Có 21 hành trình khám phá; mỗi map có cảnh quan, bảng màu và điểm tham quan riêng. Tìm 6 chiếc dorayaki để hiện nút đi tiếp.

## Cấu trúc

- `index.html`: giao diện và điểm vào của game.
- `src/game.js`: nhân vật, điều khiển, camera và luật chơi.
- `src/maps/world-builder.js`: bộ dựng cảnh dùng chung.
- `src/maps/journeys/`: 21 tệp cấu hình bản đồ riêng. Game chỉ tải tệp của map đang chơi.

## Chơi trên máy

Game dùng JavaScript modules nên không chạy bằng cách nhấp đúp trực tiếp vào `index.html`. Trên Mac, nhấp đúp `start-game.command`; game sẽ tự mở trong trình duyệt. Giữ cửa sổ Terminal mở trong lúc chơi, nhấn `Ctrl+C` để dừng. Cách thủ công: mở Terminal trong thư mục này, chạy `python3 run_game.py`, rồi mở địa chỉ được in ra. Game không cần bước build.

## Đưa lên GitHub Pages

1. Tạo một repository GitHub mới, ví dụ `doraemon-3d-game`.
2. Tải **các tệp và thư mục bên trong thư mục này** (`index.html`, `src/`, `README.md`) lên thư mục gốc của repository.
3. Mở **Settings → Pages**.
4. Trong **Build and deployment**, chọn **Deploy from a branch**, branch `main`, thư mục `/(root)`, rồi nhấn **Save**.
5. Sau khi Pages hoàn tất triển khai, mở địa chỉ mà mục Pages hiển thị (thường có dạng `https://<username>.github.io/doraemon-3d-game/`).

## Điều khiển

- `W A S D` hoặc phím mũi tên: di chuyển.
- `Space`: nhảy.
- Kéo chuột: xoay góc nhìn.
- Trên điện thoại: dùng các nút mũi tên và nút nhảy trên màn hình.

Game cần kết nối Internet để tải Three.js từ jsDelivr và phông chữ Google Fonts. Đây là game fan-made, không chính thức.
