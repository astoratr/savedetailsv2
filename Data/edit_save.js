export function editDetails(edit, editId){
  const editDetails = document.querySelectorAll(`.js-editing-details-${editId}`);
  const editInputs = document.querySelectorAll(`.js-editing-input-${editId}`)
  const save = document.querySelector(`.save-${editId}`);

  save.classList.remove('displayNone');
  edit.classList.add('displayNone');
  editDetails.forEach(editing => {
    editing.classList.add('displayNone')
  });
    
  editInputs.forEach(editing => {
    editing.classList.add('input-vis')
  })
};

export function saveDetails(save, saveId){
  const editDetails = document.querySelectorAll(`.js-editing-details-${saveId}`);
  const editInputs = document.querySelectorAll(`.js-editing-input-${saveId}`)
  const edit = document.querySelector(`.edit-${saveId}`);

  save.classList.add('displayNone');
  edit.classList.remove('displayNone');
  editDetails.forEach(editing => {
    editing.classList.remove('displayNone')
  });

  editInputs.forEach(editing => {
    editing.classList.remove('input-vis')
  });
}

