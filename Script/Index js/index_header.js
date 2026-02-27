import { notifyUser } from "../../Data/notification.js";

notifyUser();
indexHeader();

function indexHeader(){
  const headerHTML = `
    <div class="left-header">
      <img src="Image/save_details Logo.png" alt="" width="45px">
      <h1>Save Details</h1>
    </div>
    <nav class="right-header">
      <a href="index.html" class="home">
      Home
      </a>
      <a href="contactUs.html" class="contact">
        Contact us
      </a>
      <a href="dev.html" class="dev">
        Developer
        </a>
      <div class="detail_container">
        <div>Your Details</div>
          <div class="details">
            <a href="contact.html">
              <img src="Image/contact.png" alt="">
              Contacts
              </a>
            <a href="web_social.html">
              <img src="Image/world-wide-web.png" alt="">
              Web & Socail
            </a>
            <a href="todoList.html">
              <img src="Image/transaction-history.png" alt="">
              To Do List
            </a>
            <a href="document.html">
              <img src="Image/documents.png" alt="">
              Document
            </a>
            <a href="image.html">
              <img src="Image/image.png" alt="">
              Image
            </a>
          </div>
        </div>
      </nav>
  `;

  document.querySelector('header')
    .innerHTML = headerHTML;
};

const home = document.querySelector('.home');
const contact = document.querySelector('.contact');
const dev = document.querySelector('.dev')

if(location.href.endsWith('index.html')){
  home.classList.add('navLinks');
  contact.classList.remove('navLinks');
  dev.classList.remove('navLinks')
}else if(location.href.endsWith('contactUs.html')){
  home.classList.remove('navLinks');
  contact.classList.add('navLinks');
  dev.classList.remove('navLinks')
} else if(location.href.endsWith('dev.html')){
  home.classList.remove('navLinks');
  contact.classList.remove('navLinks');
  dev.classList.add('navLinks')
}