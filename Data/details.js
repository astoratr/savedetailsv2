export let social = JSON.parse(localStorage.getItem('social')) || [];

export let contact = JSON.parse(localStorage.getItem('contact')) || [];

export let todoList = JSON.parse(localStorage.getItem('todoList')) || [];

export let doc = JSON.parse(localStorage.getItem('document')) || [];

export let image = JSON.parse(localStorage.getItem('image')) || [];

export function saveToStorage(itemKey, item){
  localStorage.setItem(itemKey, JSON.stringify(item))
}

export function newDetailsStorage(newStorageKey, newStorage){
  newStorage = [];
  saveToStorage(`${newStorageKey}`, newStorage);
  location.reload()
}

export function renderInput(){
  const inputDetail = document.querySelector('.js-input-detail');
  const addDetail = document.querySelector('.js-add-detail');
  if(!inputDetail.classList.contains('input-vis')){
    inputDetail.classList.add('input-vis');
    addDetail.innerText = 'Remove';
  } else{
    inputDetail.classList.remove('input-vis');
    addDetail.innerText = 'Add';
  }
}

export function getMatchingDetail(data, indexId){
  let matchingDetail;

  data.forEach((detail, index) => {
    if(index === Number(indexId)){
      matchingDetail = detail;
    }
  });
  return matchingDetail;
}