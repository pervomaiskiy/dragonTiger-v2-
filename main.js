const popups = document.querySelectorAll('.popup');

const dragAndDropLogic = () => {
  const wrapperDM = document.querySelector('.tableContent');
  const mainWrap = document.querySelector('.main__wrapper');
  const cellsDM = document.querySelectorAll('.cell-mobDes');
  const dropItemDM = document.querySelector('.dropItemMobDes');
  const detectDevice = new MobileDetect(window.navigator.userAgent);
  const dragonMain = document.querySelector('#main-dragon');
  const tigerMain = document.querySelector('#main-tiger');

  function checkSideModal(item) {
    if(item.classList.contains('dragonCell-mobDes')){
      addClass(popups[0],'open');
      addClass(document.body,'modalOpen');
    }else if (item.classList.contains('tigerCell-mobDes')){
      addClass(popups[1],'open');
      addClass(document.body,'modalOpen');
    }
  }
  
  function addClass(elem, classElem) {
    elem.classList.add(classElem)
  }
  function removeClass(elem, classElem) {
    elem.classList.remove(classElem)
  }

  const dragDropDescTest = () => {
  
    const dragStart = function () {
      setTimeout(()=>{
        addClass(this, 'hideChip')
      },0)
    };
    const dragEnd = function () {
      setTimeout(()=>{
        removeClass(this, 'hideChip')
      },0)
    };
    const dragOver = function (event) {
      event.preventDefault();
    };
    const dragEnter = function () {
      this.classList.add('hoveredCell');
      if(this.classList.contains('dragonCell-mobDes')){
        dragonMain.classList.add('active')
      }else if (this.classList.contains('tigerCell-mobDes')){
        tigerMain.classList.add('active')
      }
    };
    const dragLeave = function () {
      this.classList.remove('hoveredCell');
      if(this.classList.contains('dragonCell-mobDes')){
        dragonMain.classList.remove('active')
      }else if (this.classList.contains('tigerCell-mobDes')){
        tigerMain.classList.remove('active')
      }
    };
    const dragDrop = function () {
      this.append(dropItemDM);
      this.classList.remove('hoveredCell');
  
      this.classList.contains('dragonCell-mobDes') ? dragonMain.classList.add('active') : tigerMain.classList.add('active');
      setTimeout(() => {
        if(this.classList.contains('dragonCell-mobDes')){
          popups[0].classList.add('open');
          dropItemDM.draggable = false;
          dropItemDM.classList.add('chipCursore');
        }else if (this.classList.contains('tigerCell-mobDes')){
          popups[1].classList.add('open');
          dropItemDM.draggable = false;
          dropItemDM.classList.add('chipCursore');
        }
      },300)
  
  
    };
    cellsDM.forEach((cell) => {
      cell.addEventListener('dragover', dragOver);
      cell.addEventListener('dragenter', dragEnter);
      cell.addEventListener('dragleave', dragLeave);
      cell.addEventListener('drop', dragDrop);
  
  
  
    });
  
    dropItemDM.addEventListener('dragstart', dragStart);
    dropItemDM.addEventListener('dragend', dragEnd);
  
  
  }
  const dragAndDropMobileTest = () => {
  
    let lastCell;
    const dragMove = (event) => {
      event.preventDefault();
  
      let touch = event.targetTouches[0];

      dropItemDM.style.top = `${touch.pageY - wrapperDM.offsetTop - (dropItemDM.offsetHeight / 2) - mainWrap.offsetTop}px`;
      dropItemDM.style.left = `${touch.pageX - wrapperDM.offsetLeft - (dropItemDM.offsetWidth / 2) - mainWrap.offsetLeft}px`;
     
      cellsDM.forEach( item => {
        if(
          dropItemDM.getBoundingClientRect().top + dropItemDM.offsetHeight / 2 < item.getBoundingClientRect().bottom &&
          dropItemDM.getBoundingClientRect().right - dropItemDM.offsetWidth / 2 > item.getBoundingClientRect().left &&
          dropItemDM.getBoundingClientRect().bottom - dropItemDM.offsetHeight / 2 > item.getBoundingClientRect().top &&
          dropItemDM.getBoundingClientRect().left + dropItemDM.offsetWidth / 2 < item.getBoundingClientRect().right 
          ){
            lastCell = item;
            if(item.classList.contains('tigerCell-mobDes')){
              item.classList.add('hoveredCell');
              tigerMain.classList.add('active')
            dragonMain.classList.remove('active')
  
  
            }else if(item.classList.contains('dragonCell-mobDes')){
              item.classList.add('hoveredCell');
              dragonMain.classList.add('active')
            tigerMain.classList.remove('active')
              
            }
  
        } else {
            item.classList.remove('hoveredCell');
        }
      })
    }
    const dragDrop = () => {
      dropItemDM.style.top = `${lastCell.offsetTop}px`
        dropItemDM.style.left = `${lastCell.offsetLeft }px`
        lastCell.append(dropItemDM);
        checkSideModal(lastCell);
    }
  
    dropItemDM.addEventListener('touchmove', dragMove);
    dropItemDM.addEventListener('touchend', dragDrop);
  
  
  
  
  }
  
  if(detectDevice.mobile()){
    dragAndDropMobileTest()
  
  }else {
    dragDropDescTest();
  }

}
dragAndDropLogic()





const soundToggle = document.querySelector('.videoContent__soundToggle'),
        videoController = document.querySelector('.videoContent__controller'),
        playToggle = document.querySelector('.videoContent__playToggle'),
        video = document.querySelector('.videoContent__video');
        

video.volume = 0.35;
let stateVideo = true;
soundToggle.addEventListener('click', ()=> {
        soundToggle.classList.toggle('active');
        video.muted = (video.muted == false) ? true : false;
    });

    video.onplaying = function() {
        stateVideo = true;
    };
    video.onpause = function() {
        stateVideo = false;
    };

    videoController.addEventListener('click', (e)=> {
        if(!e.target.classList.contains('videoContent__soundToggle')) {
            playToggle.classList.toggle('active');
            stateVideo ? (video.pause(), videoController.classList.add('active')) : (video.play(), videoController.classList.remove('active'));
        } 
    })