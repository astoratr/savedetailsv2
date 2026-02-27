import { detailsHeader } from "../Data/header.js";
import { detailsNavBar } from "../Data/navBar.js";
import { notifyUser } from "../Data/notification.js";
import { contact, renderInput, saveToStorage, newDetailsStorage, getMatchingDetail } from "../Data/details.js";
import { editDetails, saveDetails } from "../Data/edit_save.js";

notifyUser();
renderContactDetails();

window.addEventListener('online', () => {
  enableNotificaton();
  new Notification('Hello!', {
    body: 'This is a website notification.'
  });
});

function renderContactDetails(){
  /* document.querySelector('.js-contact-counter')
    .textContent = `(${contact.length})`; */
  
  const detailName = document.querySelector('.name');
  const detailNumber = document.querySelector('.number');
  const detailGender = document.querySelector('.gender');
  const detailAddress = document.querySelector('.address');
  const inputDetail = document.querySelector('.js-input-detail');
  const update = document.querySelector('.js-update-detail');

  updateData();

  function updateDetail(){
    const addDetail = document.querySelector('.js-add-detail');
    const name = detailName.value;
    const number = detailNumber.value;
    const gender = detailGender.value;
    const address = detailAddress.value

    if((gender || address) && name && number){
      contact.push({
        name,
        number,
        gender,
        address
      });
      
      inputDetail.classList.remove('input-vis');
      addDetail.innerText = 'Add'
      
      detailName.value = '';
      detailNumber.value = '';
      detailGender.value = '';
      detailAddress.value = '';

      updateData();
      saveToStorage('contact', contact)
    } else{
      update.innerText = 'Not fill';
      setTimeout(() => {
      update.innerText = 'Add'
      }, 2000)
    }
  };

  function updateData(){
    let html = '';

    contact.forEach((detail, index) => {
      const { name, number, gender, address } = detail;
      html += `
        <div class="details">
          <div class="details_number">${index + 1}.</div>
          <div>
            Name:
            <span class="js-editing-details-${index}">${name}</span>
            <input type="text" placeholder="Contact Name" value="${name}" class="name js-editing-input-${index} js-edit-name-${index}" hidden>
          </div>
          <div>
            Mobile:
            <span class="js-editing-details-${index}">${number}</span>
            <input type="number" placeholder="Mobile No." value="${number}" class="number js-editing-input-${index} js-edit-number-${index}" hidden>
          </div>
          <div>
            Gender:
            <span class="js-editing-details-${index}">${gender}</span>
            <select class="gender js-editing-input-${index} js-edit-gender-${index}" hidden>
              <option value="${gender}">${gender}</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div>
            City/State:
            <span class="js-editing-details-${index}">${address}</span>
            <input type="text" placeholder="City/State" value="${address}" class="address js-editing-input-${index} js-edit-address-${index}" hidden>
          </div>
          <div class="details_tools">
            <button class="green js-edit edit-${index}" data-edit-id="${index}">Edit</button>
            <button class="green displayNone save-${index} js-save" data-save-id="${index}">Save</button>
            
            <a href="tel:+${number}">
              <button class="green">Call</button>
            </a>

            <button class="green" onclick="navigator.clipboard.writeText(${number})">Copy Number</button>

            <button class="js-delete red" data-details-id="${index}">Delete</button>
          </div>
        </div> 
      `;
      
    });
    document.querySelector('.js-details')
    .innerHTML = html;

    saveToStorage('contact', contact)
  };

  document.body
    .addEventListener('keydown', (event) => {
      if(event.key === 'Enter'){
        updateDetail();
        renderContactDetails()
      }
    })

  update.addEventListener('click', () => {
    updateDetail();
    renderContactDetails()
  });

  document.querySelector('.js-delete-details')
    .addEventListener('click', () => {
      document.querySelectorAll('.details')
        .forEach(detailContainer => {
          detailContainer.remove()
        });

      newDetailsStorage('contact', contact);
      location.reload()
    });
    

  document.querySelectorAll('.js-delete')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const {detailsId} = button.dataset;

        contact.splice(detailsId, 1);
        updateData();
        renderContactDetails();
        saveToStorage('contact', contact)
      })
    });

  document.querySelectorAll('.js-edit')
    .forEach(edit => {
      edit.addEventListener('click', () => {
        const {editId} = edit.dataset;
        editDetails(edit, editId)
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
};

document.querySelector('.js-add-detail')
  .addEventListener('click', () => {
      renderInput()
  });

function updateNewDetails(indexId){
  const newName = document.querySelector(`.js-edit-name-${indexId}`).value.trim();
  const newNumber = document.querySelector(`.js-edit-number-${indexId}`).value.trim();
  const newGender = document.querySelector(`.js-edit-gender-${indexId}`).value.trim();
  const newAddress = document.querySelector(`.js-edit-address-${indexId}`).value.trim();

  const matchingDetail = getMatchingDetail(contact, indexId);
  matchingDetail.name = newName;
  matchingDetail.number = newNumber;
  matchingDetail.gender = newGender;
  matchingDetail.address = newAddress;

  saveToStorage('contact', contact);
  renderContactDetails()
};