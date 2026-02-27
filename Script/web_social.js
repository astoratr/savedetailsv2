import { detailsHeader } from "../Data/header.js";
import { detailsNavBar } from "../Data/navBar.js";
import { notifyUser } from "../Data/notification.js";
import { social, renderInput, saveToStorage, newDetailsStorage, getMatchingDetail } from "../Data/details.js";
import { editDetails, saveDetails } from "../Data/edit_save.js";

notifyUser()
renderSocialDetails();

function renderSocialDetails(){
  const detailName = document.querySelector('.name');
  const detailEmail = document.querySelector('.email');
  const detailNumber = document.querySelector('.number');
  const detailPassword = document.querySelector('.password');
  const detailUrl  = document.querySelector('.url');
  const inputDetail = document.querySelector('.js-input-detail');
  const update = document.querySelector('.js-update-detail');

  updateData();

  function updateDetail(){
    const addDetail = document.querySelector('.js-add-detail');
    const name = detailName.value;
    const url = detailUrl.value;
    const mail = detailEmail.value;
    const number = detailNumber.value;
    const password = detailPassword.value;

    if((mail || number || url) && name && password){
      social.push({
        name,
        url,
        mail,
        number,
        password
      });
      
      inputDetail.classList.remove('input-vis');
      addDetail.innerText = 'Add'
      
      detailName.value = '';
      detailUrl.value = '';
      detailEmail.value = '';
      detailNumber.value = '';
      detailPassword.value = '';

      updateData();
      saveToStorage('social', social)
    } else{
      update.innerText = 'Not fill';
      setTimeout(() => {
      update.innerText = 'Add'
      }, 2000)
    }
  };

  function updateData(){
    let html = '';

    social.forEach((detail, index) => {
      const { name, url, mail, number, password } = detail;
      const containUrl = !url ? '#' : `https://${url}`;
      html += `
        <div class="details">
          <div class="details_number">${index + 1}.</div>
          <div>
            Name:
            <span class="js-editing-details-${index}">${name}</span>
            <input type="text" placeholder="Contact Name" value="${name}" class="name js-editing-input-${index} js-edit-name-${index}" hidden>
          </div>
          <div>
            URL:
            <span class="js-editing-details-${index}">${url}</span>
            <input type="url" placeholder="URL" value="${url}" class="name js-editing-input-${index} js-edit-url-${index}" hidden>
          </div>
          <div>
            Mail:
            <span class="js-editing-details-${index}">${mail}</span>
            <input type="email" placeholder="Mail" value="${mail}" class="name js-editing-input-${index} js-edit-mail-${index}" hidden>
          </div>
          <div>
            Mobile:
            <span class="js-editing-details-${index}">${number}</span>
            <input type="number" placeholder="Mobile No." value="${number}" class="number js-editing-input-${index} js-edit-number-${index}" hidden>
          </div>
          <div>
            Password:
            <span class="js-editing-details-${index}">${password}</span>
            <input type="text" placeholder="password" value="${password}" class="address js-editing-input-${index} js-edit-password-${index}" hidden>
          </div>
          <div class="details_tools">
            <button class="green js-edit edit-${index}" data-edit-id="${index}">Edit</button>
            <button class="green displayNone save-${index} js-save" data-save-id="${index}">Save</button>
            
            <a href="https://${url}" target="_blank">
              <button class="green">Open</button>
            </a>

            <button class="green" onclick="navigator.clipboard.writeText('${url}')">Copy Link</button>

            <button class="js-delete red" data-details-id="${index}">Delete</button>
          </div>
        </div>
      `;
    });
    document.querySelector('.js-details')
      .innerHTML = html;
    
    saveToStorage('sociail', social);
  };

  document.body
    .addEventListener('keydown', (event) => {
      if(event.key === 'Enter'){
        updateDetail();
        renderSocialDetails()
      }
    })

  update.addEventListener('click', () => {
      updateDetail();
      renderSocialDetails();
  })

  document.querySelector('.js-delete-details')
    .addEventListener('click', () => {
      document.querySelectorAll('.details')
        .forEach(detailContainer => {
          detailContainer.remove()
        })
        newDetailsStorage('social', social);
    })

  document.querySelectorAll('.js-delete')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const {detailsId} = button.dataset;

        social.splice(detailsId, 1);
        updateData();
        renderSocialDetails();
        saveToStorage('social', social)
      })
    });

  document.querySelectorAll('.js-edit')
    .forEach(edit => {
      edit.addEventListener('click', () => {
        const {editId} = edit.dataset;
        editDetails(edit, editId);
      })
    });

  document.querySelectorAll('.js-save')
    .forEach(save => {
      save.addEventListener('click', () => {
        const {saveId} = save.dataset;
        saveDetails(save, saveId)
        updateNewDetails(saveId);
      })
    });
}

document.querySelector('.js-add-detail')
  .addEventListener('click', () => {
    renderInput();
  });

  function updateNewDetails(indexId){
    const newName = document.querySelector(`.js-edit-name-${indexId}`).value.trim();
    const newURL = document.querySelector(`.js-edit-url-${indexId}`).value.trim();
    const newMail = document.querySelector(`.js-edit-mail-${indexId}`).value.trim();
    const newNumber = document.querySelector(`.js-edit-number-${indexId}`).value.trim();
    const newPassword = document.querySelector(`.js-edit-password-${indexId}`).value.trim();
  
    const matchingDetail = getMatchingDetail(social, indexId);
    matchingDetail.name = newName;
    matchingDetail.url = newURL;
    matchingDetail.mail = newMail;
    matchingDetail.number = newNumber;
    matchingDetail.password = newPassword
  
    saveToStorage('social', social);
    renderSocialDetails()
  };