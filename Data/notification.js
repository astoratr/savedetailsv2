import getDay from "./days.js";
import {saveToStorage, todoList} from '../Data/details.js';
import { getMatchingDetail } from "../Data/details.js";

export function notifyUser(){
  setInterval(() => {
    todoList.forEach(details => {
      if(details.alarm === 'On'){
        const todayDate = getDay('presentDate');
        const todayTime = getDay('presentTime');
        
        if(details.date === todayDate){
          if(details.time === todayTime){

            details.alarm = 'Done';

            new Notification('Todo List:', {
              body: `Name: ${details.name}
Date: ${details.date}
Time: ${details.time}
From: SaveDetails Reminder`
            });

            alert(`Todo List:
Name: ${details.name}
Date: ${details.date}
Time: ${details.time}
From: SaveDetails Reminder`);

            document.querySelectorAll('.js-reminder')
              .forEach(reminder => {
                const {reminderId} = reminder.dataset;
                const matchingDetail = getMatchingDetail(todoList, reminderId);

                if(matchingDetail.time === todayTime){
                  reminder.textContent = 'Notified';
                  reminder.style.backgroundColor = 'rgb(158, 158, 18)';
                }
              });
          };
        };
      };
    });
    saveToStorage('todoList', todoList)
  }, (1000 * 20));
};

/* function enableNotificaton(){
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

  new Notification('Hello!', {
    body: 'This is a website notification.'
  });
}; */