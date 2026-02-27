import { detailsHeader } from "../Data/header.js";
import { detailsNavBar } from "../Data/navBar.js";
import { notifyUser } from "../Data/notification.js";
import { todoList, renderInput, saveToStorage, newDetailsStorage, getMatchingDetail } from "../Data/details.js";
import { editDetails, saveDetails } from "../Data/edit_save.js";
console.log(todoList)
notifyUser()

renderToDoDetails();

function renderToDoDetails(){
  const detailName = document.querySelector('.name');
  const detailDate = document.querySelector('.date');
  const detailTime = document.querySelector('.time');
  const inputDetail = document.querySelector('.js-input-detail');
  const update = document.querySelector('.js-update-detail');

  updateData();

  function updateDetail(){
    const addDetail = document.querySelector('.js-add-detail');
    const name = detailName.value;
    const date = detailDate.value;
    const time = detailTime.value;

    if((date || time) && name){
      todoList.push({
        name,
        date,
        time,
        alarm: 'Off'
      });
      
      inputDetail.classList.remove('input-vis');
      addDetail.innerText = 'Add'
      
      detailName.value = '';
      detailDate.value = '';
      detailTime.value = '';

      updateData();
    } else{
      update.innerText = 'Not fill';
      setTimeout(() => {
      update.innerText = 'Add'
      }, 2000)
    }
  };

  function updateData(){
    let html = '';

    todoList.forEach((detail, index) => {
      const { name, date, time } = detail;
      html += `
        <div class="details">
          <div class="details_number">${index + 1}.</div>
          <div>
            Name:
            <span class="js-editing-details-${index}">${name}</span>
            <input type="text" placeholder="Todo Name" value="${name}" class="js-editing-input-${index} js-edit-name-${index}" hidden>
          </div>
          <div>
            Date:
            <span class="js-editing-details-${index}">${date}</span>
            <input type="date" value="${date}" class="js-editing-input-${index} js-edit-date-${index}" hidden>
          </div>
          <div>
            Time:
            <span class="js-editing-details-${index}">${time}</span>
            <input type="time" value="${time}" class="js-editing-input-${index} js-edit-time-${index}" hidden>
          </div>

          <div class="details_tools">
            <button class="green js-edit edit-${index}" data-edit-id="${index}">Edit</button>
            
            <button class="green displayNone save-${index} js-save" data-save-id="${index}">Save</button>
            
            <button class="green js-reminder" data-reminder-id="${index}">Notify</button>

            <button class="js-delete red" data-details-id="${index}">Delete</button>
          </div>
        </div> 
      `;
    }); 
    document.querySelector('.js-details')
      .innerHTML = html;

    saveToStorage('todoList', todoList)
  };

  document.body
    .addEventListener('keydown', (event) => {
      if(event.key === 'Enter'){
        updateDetail();
        renderToDoDetails()
      }
    });

  update.addEventListener('click', () => {
    updateDetail();
    renderToDoDetails()
  });

  document.querySelector('.js-delete-details')
    .addEventListener('click', () => {
      document.querySelectorAll('.details')
        .forEach(detailContainer => {
          detailContainer.remove()
        })
      newDetailsStorage('todoList', todoList);
    });

  document.querySelectorAll('.js-delete')
    .forEach((button) => {
      button.addEventListener('click', () => {
        const {detailsId} = button.dataset;

        todoList.splice(detailsId, 1);
        updateData();
        renderToDoDetails();
        saveToStorage('todoList', todoList)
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
    
  document.querySelectorAll('.js-reminder')
    .forEach(reminder => {
      const {reminderId} = reminder.dataset;
      const matchingDetail = getMatchingDetail(todoList, reminderId);
      
      if(matchingDetail.alarm === 'On'){
        reminder.textContent = 'Notify ON';
        reminder.style.backgroundColor = 'rgb(158, 158, 18)';
        return
      };

      if(matchingDetail.alarm === 'Done'){
        reminder.textContent = 'Notified';
        reminder.style.backgroundColor = 'rgb(158, 158, 18)';
      }
    });
    
  document.querySelectorAll('.js-reminder')
    .forEach(reminder => {
      reminder.addEventListener('click', () => {
        const {reminderId} = reminder.dataset;
        
        const details = getMatchingDetail(todoList, reminderId);
        
        if(Notification.permission === 'granted'){
          if(reminder.textContent === 'Notify'){
            reminder.textContent = 'Setting....!';
            setTimeout(() => {
              reminder.textContent = 'Notify ON'
            }, 2000);
            reminder.style.backgroundColor = 'rgb(158, 158, 18)';
            
            details.alarm = 'On';
          }else{
            reminder.textContent = 'Notify OFF';
            setTimeout(() => {
              reminder.textContent = 'Notify'
            }, 1500);
            reminder.style.backgroundColor = 'green'
            
            details.alarm = 'Off'
          }
          saveToStorage('todoList', todoList)
        }else{
          document.querySelector('.js-allowNotify')
            .style.color = 'red'
          setTimeout(() => {
            document.querySelector('.js-allowNotify')
              .style.color = 'black'
          }, 2000);
        }
      });
    })
};
  
document.querySelector('.js-add-detail')
  .addEventListener('click', () => {
    renderInput();
  });
  
function updateNewDetails(indexId){
  const newName = document.querySelector(`.js-edit-name-${indexId}`).value.trim();
  const newDate = document.querySelector(`.js-edit-date-${indexId}`).value;
  const newTime = document.querySelector(`.js-edit-time-${indexId}`).value;
  
  const matchingDetail = getMatchingDetail(todoList, indexId);
  matchingDetail.name = newName;
  matchingDetail.date = newDate;
  matchingDetail.time = newTime;  
  
  saveToStorage('todoList', todoList);
  renderToDoDetails()
};
  
if(Notification.permission === 'granted'){
  document.querySelector('.js-allowNotify')
    .classList.add('notificationAllowed');
  document.querySelector('.js-enable-notification')
    .checked = true;
};
  
document.querySelector('.js-enable-notification')
  .addEventListener('click', () => {
    if(!("Notification" in window)){
      alert('This browser does not support Notification')
    } else if(Notification.permission === 'granted'){
      alert('Notification already enable')
    } else if(Notification.permission !== 'denied'){
      Notification.requestPermission().then(function(permission) {
        if(permission === 'granted') {
          alert('Notification enabled!')
        }
      })
    }
    setTimeout(() => {
      document.querySelector('.js-allowNotify')
        .classList.add('notificationAllowed');
    }, 3000)
  });