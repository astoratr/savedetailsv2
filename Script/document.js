import { detailsHeader } from "../Data/header.js";
import { detailsNavBar } from "../Data/navBar.js";
import { notifyUser } from "../Data/notification.js";
import { doc, renderInput, saveToStorage, newDetailsStorage } from "../Data/details.js";

notifyUser();
renderDocDetails();

function renderDocDetails(){
  const detailName = document.querySelector('.name');
  const detailFile = document.querySelector('.file');
  const detailFileName = document.querySelector('.fileName');
  const detailFileSize = document.querySelector('.fileSize');
  const update = document.querySelector('.js-update-detail');
  const inputDetail = document.querySelector('.js-input-detail');
  let src;

  detailFile.addEventListener('change', () => {
    const file = detailFile.files[0];

    if(file.type.startsWith('application')){
      detailFileName.style.color = 'black';
      const reader = new FileReader();
      reader.onload = () => {
        src = reader.result;
        detailFileName.value = file.name;
        detailFileSize.value = file.size < (10 * 100000) ? `${Math.round(file.size / 1024)} KB` : `${Math.round((file.size / 1024) / 1024)} MB`;
      }
      
      reader.readAsDataURL(file);

    } else{
      detailFileName.value = 'File type Not Allowed';
      detailFileName.style.color = 'red';
      detailFileSize.value = '';
    }

  });

  updateData();

  function updateDetail(){
    const addDetail = document.querySelector('.js-add-detail');
    const name = detailName.value;
    const fileName = detailFileName.value;
    const fileSize = detailFileSize.value

    if(name && fileName && fileSize){
      doc.push({
        name,
        fileName,
        fileSize,
        src
      });
      
      inputDetail.classList.remove('input-vis');
      addDetail.innerText = 'Add'
      
      detailName.value = '';
      detailFileName.value = '';
      detailFileSize.value = '';

      updateData();
      saveToStorage('document', doc)
    } else{
      update.innerText = 'Not fill';
      setTimeout(() => {
      update.innerText = 'Add'
      }, 2000)
    }
  };

  function updateData(){
    let html = '';

    doc.forEach((detail, index) => {
      const { name, fileName, fileSize, src} = detail;
      html += `
        <div class="details">
          <div class="details_number">${index + 1}.</div>
          <div>
            Name:
            <span>${name}</span>
          </div>
          <div>
            Doc. Name:
            <span>${fileName}</span>
          </div>
          <div>
            Doc. Size:
            <span>${fileSize}</span>
          </div>
          
          <div class="details_tools">            
            <a href="${src}" target="_blank">
              <button class="green">Preview</button>
            </a>
            <a href="${src}" download="${fileName}">
              <button class="green">Download</button>
            </a>

            <button class="js-delete red" data-details-id="${index}">Delete</button>
          </div>
        </div> 
      `;
      
    });
    document.querySelector('.js-details')
      .innerHTML = html;

    saveToStorage('document', doc)
  };

  document.body
    .addEventListener('keydown', (event) => {
      if(event.key === 'Enter'){
        updateDetail();
        renderDocDetails()
      }
    })

  update.addEventListener('click', () => {
    updateDetail();
    renderDocDetails()
  });

  document.querySelector('.js-delete-details')
    .addEventListener('click', () => {
      document.querySelectorAll('.details')
        .forEach(detailContainer => {
          detailContainer.remove()
        });

      newDetailsStorage('document', doc);
      location.reload()
    });
    

  document.querySelectorAll('.js-delete')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const {detailsId} = button.dataset;

        doc.splice(detailsId, 1);
        updateData();
        renderDocDetails();
        saveToStorage('document', doc)
      })
    });

};

document.querySelector('.js-add-detail')
  .addEventListener('click', () => {
      renderInput()
  });