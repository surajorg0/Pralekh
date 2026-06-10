// Custom sorting algorithm prioritizing priced services
const getSortedServices = (list) => {
  return [...list].sort((a, b) => {
    const priceA = a.price && a.price.trim() !== "";
    const priceB = b.price && b.price.trim() !== "";
    if (priceA && !priceB) return -1;
    if (!priceA && priceB) return 1;
    return 0; // maintain original order
  });
};

// Global showServiceDocs function referencing the unified servicesDataList
window.showServiceDocs = function(serviceId) {
  if (typeof servicesDataList === 'undefined') {
    console.error('servicesDataList is not loaded!');
    return;
  }
  const service = servicesDataList.find(s => s.id === serviceId);
  if (service) {
    const titleEl = document.getElementById('serviceDocsModalTitle');
    const listEl = document.getElementById('serviceDocsList');
    if (titleEl) titleEl.innerText = service.title;
    if (listEl) listEl.innerHTML = service.docs_html || '<p class="text-light opacity-70">No specific documents required. Download the app to book directly.</p>';
    
    const modalEl = document.getElementById('serviceDocsModal');
    if (modalEl) {
      const myModal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
      myModal.show();
    }
  } else {
    console.error('Service data not found for ID:', serviceId);
  }
};

// Render function
function renderServicesInCategory(containerId, category) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  if (typeof servicesDataList === 'undefined') {
    container.innerHTML = '<div class="col-12 text-center text-light">Loading services data...</div>';
    return;
  }
  
  const sortedList = getSortedServices(servicesDataList);
  const filteredList = sortedList.filter(s => s.category === category);
  
  if (filteredList.length === 0) {
    container.innerHTML = '<div class="col-12 text-center text-light">No services found in this category.</div>';
    return;
  }
  
  let html = '';
  filteredList.forEach(item => {
    const label = item.label || item.category.toUpperCase().replace('-', ' ');
    const priceHtml = item.price && item.price.trim() !== "" 
      ? `<p class="fs-4 fw-bold mb-3" style="color: #fe6000 !important;">${item.price}</p>`
      : `<p class="fs-6 text-muted mb-3" style="color: #9CA3AF !important; font-style: italic;">Price on Request</p>`;
      
    if (item.hasModal) {
      html += `
        <a class="col-md-4 service-card-item ${category} text-decoration-none" href="javascript:void(0);" onclick="showServiceDocs('${item.id}')">
          <div class="card h-100 border-0 rounded-4 service-card-bg p-4 card-hover d-flex flex-column" style="background-color: #212634; transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <div class="service-icon-dot rounded p-2 d-flex align-items-center justify-content-center border" style="width: 45px; height: 45px; background-color: #1a1e29; border-color: #333a4d !important;">
                <div class="rounded-circle" style="width: 10px; height: 10px; background-color: #fe6000;"></div>
              </div>
              <span class="text-muted fw-bold" style="font-size: 0.7rem; letter-spacing: 1px; color: #9CA3AF !important;">${label}</span>
            </div>
            <h4 class="text-white mb-2 fs-5 fw-bold mt-2">${item.title}</h4>
            ${priceHtml}
            <p class="fs-6 fw-bold mb-0 mt-auto" style="color: #fe6000 !important;">View Details &rarr;</p>
          </div>
        </a>
      `;
    } else {
      html += `
        <div class="col-md-4 service-card-item ${category}">
          <div class="card h-100 border-0 rounded-4 service-card-bg p-4 card-hover d-flex flex-column" style="background-color: #212634; transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <div class="service-icon-dot rounded p-2 d-flex align-items-center justify-content-center border" style="width: 45px; height: 45px; background-color: #1a1e29; border-color: #333a4d !important;">
                <div class="rounded-circle" style="width: 10px; height: 10px; background-color: #fe6000;"></div>
              </div>
              <span class="text-muted fw-bold" style="font-size: 0.7rem; letter-spacing: 1px; color: #9CA3AF !important;">${label}</span>
            </div>
            <h4 class="text-white mb-2 fs-5 fw-bold mt-2">${item.title}</h4>
            ${priceHtml}
            <a class="btn btn-outline-light btn-sm rounded-pill mt-auto w-100 d-flex align-items-center justify-content-center" href="https://play.google.com/store/apps/details?id=com.msquare.pralekh&pli=1" target="_blank" style="border-color: rgba(255,255,255,0.2); font-size: 0.85rem;">
              <i class="ai-download me-2"></i> Download App to Book
            </a>
          </div>
        </div>
      `;
    }
  });
  
  container.innerHTML = html;
}

// Initialise tab switching and rendering
document.addEventListener('DOMContentLoaded', () => {
  const tabContainers = document.querySelectorAll('.service-tabs-wrapper');
  
  tabContainers.forEach(wrapper => {
    const tabs = wrapper.querySelectorAll('.service-tab');
    const containerId = wrapper.getAttribute('data-container-id') || 'service-cards-container';
    
    tabs.forEach(tab => {
      tab.addEventListener('click', function() {
        // Reset all tabs in this wrapper
        tabs.forEach(t => {
          t.classList.remove('active');
          t.style.backgroundColor = 'transparent';
          t.style.color = '#9CA3AF';
          t.style.setProperty('color', '#9CA3AF', 'important');
        });
        
        // Set active tab styles
        this.classList.add('active');
        this.style.backgroundColor = '#1a1e29';
        this.style.setProperty('color', '#fe6000', 'important');
        
        const category = this.getAttribute('data-target');
        renderServicesInCategory(containerId, category);
      });
    });
    
    // Initialise first active tab
    const initialActive = wrapper.querySelector('.service-tab.active');
    if (initialActive) {
      const category = initialActive.getAttribute('data-target');
      renderServicesInCategory(containerId, category);
    }
  });
});
