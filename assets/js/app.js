const serviceCategories = [
  {
    id: "electric",
    name: "Điện dân dụng",
    icon: "💡",
    description: "Sửa chữa, lắp đặt thiết bị điện trong gia đình",
    available: 126,
    duration: "Đến trong 30 phút"
  },
  {
    id: "water",
    name: "Nước - Ống",
    icon: "🚰",
    description: "Thông tắc, sửa ống nước và thiết bị vệ sinh",
    available: 89,
    duration: "Đến trong 45 phút"
  },
  {
    id: "ac",
    name: "Điều hòa - Máy lạnh",
    icon: "❄️",
    description: "Vệ sinh, bảo dưỡng và sửa chữa máy lạnh",
    available: 64,
    duration: "Đến trong 60 phút"
  },
  {
    id: "clean",
    name: "Vệ sinh nhà cửa",
    icon: "🧹",
    description: "Dọn dẹp nhà, giặt sofa, thảm, rèm",
    available: 153,
    duration: "Chủ động chọn giờ"
  },
  {
    id: "tech",
    name: "IT - Thiết bị số",
    icon: "🖥️",
    description: "Cài đặt phần mềm, sửa máy tính, mạng",
    available: 42,
    duration: "Đến trong 2 giờ"
  },
  {
    id: "building",
    name: "Xây dựng - Cải tạo",
    icon: "🏗️",
    description: "Sơn sửa, chống thấm, cải tạo không gian",
    available: 36,
    duration: "Đặt lịch trước 1 ngày"
  }
];

const workers = [
  {
    name: "Nguyễn Trí Hào",
    categoryId: "electric",
    rating: 4.97,
    completedJobs: 540,
    tags: ["Điện gia dụng", "Tư vấn miễn phí", "Bảo hành 90 ngày"],
    status: "Sẵn sàng trong 20 phút"
  },
  {
    name: "Trần Quang Vũ",
    categoryId: "water",
    rating: 4.93,
    completedJobs: 420,
    tags: ["Thông tắc ống", "Sửa vòi nước", "Lắp thiết bị vệ sinh"],
    status: "Sẵn sàng trong 30 phút"
  },
  {
    name: "Lê Thị Ngọc Bích",
    categoryId: "clean",
    rating: 4.95,
    completedJobs: 610,
    tags: ["Tổng vệ sinh", "Giặt sofa", "Khử khuẩn"],
    status: "Nhận lịch sáng mai"
  },
  {
    name: "Phạm Hữu Dũng",
    categoryId: "ac",
    rating: 4.99,
    completedJobs: 310,
    tags: ["Vệ sinh máy lạnh", "Bơm gas", "Lắp đặt"],
    status: "Sẵn sàng trong 45 phút"
  }
];

const quickWorkers = [
  { name: "Tài - Điện lạnh", distance: "2.3km" },
  { name: "Hiếu - Sửa ống nước", distance: "1.1km" },
  { name: "Mai - Dọn dẹp", distance: "0.8km" },
  { name: "Khang - Điện dân dụng", distance: "3.0km" }
];

const categoriesEl = document.querySelector("#categories");
const workerGridEl = document.querySelector("#workerGrid");
const serviceSelectEl = document.querySelector("#serviceSelect");
const bookingFormEl = document.querySelector("#bookingForm");
const bookingSummaryEl = document.querySelector("#bookingSummary");
const availableWorkersEl = document.querySelector("#availableWorkers");

function renderCategories() {
  const markup = serviceCategories
    .map(
      (category) => `
        <article class="category-card" data-category="${category.id}">
          <div class="category-card__icon">${category.icon}</div>
          <h3 class="category-card__title">${category.name}</h3>
          <p>${category.description}</p>
          <div class="category-card__meta">
            <span>${category.available} thợ</span>
            <span>${category.duration}</span>
          </div>
        </article>
      `
    )
    .join("");

  categoriesEl.innerHTML = markup;
}

function renderWorkers(filterId = null) {
  const filteredWorkers = filterId
    ? workers.filter((worker) => worker.categoryId === filterId)
    : workers;

  const markup = filteredWorkers
    .map(
      (worker) => `
        <article class="worker-card">
          <div class="worker-card__header">
            <h3 class="worker-card__name">${worker.name}</h3>
            <span class="worker-card__rating">⭐ ${worker.rating.toFixed(2)}</span>
          </div>
          <p>${worker.completedJobs} đơn hoàn thành • ${worker.status}</p>
          <div class="worker-card__tags">
            ${worker.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
          <button class="btn btn--ghost" data-book="${worker.categoryId}">Đặt ${serviceLabel(worker.categoryId)}</button>
        </article>
      `
    )
    .join("");

  workerGridEl.innerHTML = markup;
}

function renderServiceOptions() {
  const options = serviceCategories
    .map((category) => `<option value="${category.id}">${category.name}</option>`)
    .join("");
  serviceSelectEl.innerHTML = `<option value="" disabled selected>Chọn dịch vụ</option>${options}`;
}

function renderQuickWorkers() {
  if (!availableWorkersEl) return;
  const markup = quickWorkers
    .map(
      (worker) => `
        <li>
          <strong>${worker.name}</strong>
          <span>${worker.distance} • Có thể nhận ngay</span>
        </li>
      `
    )
    .join("");

  availableWorkersEl.innerHTML = markup;
}

function serviceLabel(id) {
  const found = serviceCategories.find((category) => category.id === id);
  return found ? found.name.toLowerCase() : "dịch vụ";
}

function handleCategoryClick(event) {
  const article = event.target.closest(".category-card");
  if (!article) return;

  const { category } = article.dataset;
  renderWorkers(category);
  serviceSelectEl.value = category;
  article.scrollIntoView({ behavior: "smooth", block: "center" });
}

function handleWorkerCTA(event) {
  const button = event.target.closest("button[data-book]");
  if (!button) return;

  const { book } = button.dataset;
  serviceSelectEl.value = book;
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const summary = {
    name: formData.get("customerName"),
    phone: formData.get("phone"),
    service: serviceLabel(formData.get("service")),
    schedule: new Date(formData.get("schedule")).toLocaleString("vi-VN"),
    address: formData.get("address"),
    description: formData.get("description")
  };

  bookingSummaryEl.innerHTML = `
    <div class="summary-card">
      <strong>Khách hàng</strong>
      <p>${summary.name}</p>
      <p>Điện thoại: ${summary.phone}</p>
    </div>
    <div class="summary-card">
      <strong>Dịch vụ</strong>
      <p>${summary.service}</p>
      <p>Thời gian: ${summary.schedule}</p>
    </div>
    <div class="summary-card">
      <strong>Địa chỉ</strong>
      <p>${summary.address}</p>
    </div>
    <div class="summary-card">
      <strong>Mô tả</strong>
      <p>${summary.description}</p>
    </div>
    <p class="text-muted">CSKH sẽ gọi xác nhận trong 3 phút. Vui lòng giữ điện thoại bên mình.</p>
  `;

  bookingSummaryEl.scrollIntoView({ behavior: "smooth" });
  bookingSummaryEl.focus({ preventScroll: true });
}

function init() {
  renderCategories();
  renderWorkers();
  renderServiceOptions();
  renderQuickWorkers();

  categoriesEl.addEventListener("click", handleCategoryClick);
  workerGridEl.addEventListener("click", handleWorkerCTA);
  bookingFormEl.addEventListener("submit", handleBookingSubmit);
}

window.addEventListener("DOMContentLoaded", init);
