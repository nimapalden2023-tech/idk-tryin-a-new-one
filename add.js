// Existing code (your current add-item.js)
document.addEventListener('DOMContentLoaded', function () {
  // works with any page that has container with id items-container and button id add-item-btn
  const container = document.getElementById('items-container');
  const addBtn = document.getElementById('add-item-btn');

  if (container && addBtn) {
    function createSection(index) {
      const wrapper = document.createElement('div');
      wrapper.className = 'item-section';
      wrapper.dataset.index = index;
      wrapper.innerHTML = `
        <label>Section title: <input class="input" name="section_title_${index}" type="text" placeholder="Short title"></label>
        <label>Date: <input class="input" name="section_date_${index}" type="date"></label>
        <label>Description: <textarea class="input" name="section_desc_${index}" rows="3" placeholder="Describe this part"></textarea></label>
        <label>Image URL: <input class="input" name="section_img_${index}" type="url" placeholder="https://... (optional)"></label>
        <label>Video URL: <input class="input" name="section_vid_${index}" type="url" placeholder="YouTube or MP4 link (optional)"></label>
        <div style="display:flex;gap:8px;margin-top:8px">
          <button type="button" class="remove-section-btn">Remove</button>
        </div>
      `;
      wrapper.querySelector('.remove-section-btn').addEventListener('click', () => wrapper.remove());
      return wrapper;
    }

    let sectionCount = 0;
    addBtn.addEventListener('click', () => {
      sectionCount += 1;
      const sec = createSection(sectionCount);
      container.appendChild(sec);
      sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // ----------------------------------------
  // Vlog-specific code
  const vlogContainer = document.getElementById('items-container');
  const vlogAddBtn = document.getElementById('add-item-btn');

  if (vlogContainer && vlogAddBtn) {
    let vlogCount = 0;

    function createVlogEntry(index) {
      const wrapper = document.createElement('div');
      wrapper.className = 'vlog-entry';
      wrapper.dataset.index = index;
      wrapper.innerHTML = `
        <label>Title: <input type="text" placeholder="Vlog title" class="input" /></label><br>
        <label>Date: <input type="date" class="input" /></label><br>
        <label>Description: <textarea placeholder="Write description here" rows="3" class="input"></textarea></label><br>
        <label>Thumbnail URL: <input type="url" placeholder="https://..." class="input" /></label><br>
        <button type="button" class="remove-btn">Remove</button>
      `;
      wrapper.querySelector('.remove-btn').addEventListener('click', () => wrapper.remove());
      return wrapper;
    }

    vlogAddBtn.addEventListener('click', () => {
      vlogCount++;
      const entry = createVlogEntry(vlogCount);
      vlogContainer.appendChild(entry);
      entry.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
});
