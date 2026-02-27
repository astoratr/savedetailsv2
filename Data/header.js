export function detailsHeader(){
  const html = `
    <div class="left_header js-left_header" title="Close Sidebar">
      <img src="Image/left-arrow.png" alt="" width="20px">
    </div>
    <img src="Image/menu.png" width="25px" class="menu" title="Open Sidebar">
    <div class="middle_header">
      <input type="search" placeholder="Search">
      <button>
        <img src="Image/search.png" alt="search" width="16px">
      </button>
    </div>
    <div class="right_header">
      <button class="green js-add-detail">Add</button>
      <button class="js-delete-details delete red">Delete all</button>
    </div>
  `;

  return html;
};

document.querySelector('.js-header')
  .innerHTML = detailsHeader();


const menu = document.querySelector('.menu');
const returnMenu = document.querySelector('.js-left_header')
const navBar = document.querySelector('.js-navbar');
  
menu.addEventListener('click', () => {
    menu.classList.add('opened');
    returnMenu.classList.add('returnMenu')
    navBar.classList.add('navOpen')
  });

returnMenu.addEventListener('click', () => {
    menu.classList.remove('opened');
    returnMenu.classList.remove('returnMenu')
    navBar.classList.remove('navOpen')
  });