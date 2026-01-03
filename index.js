
let boxes=document.querySelectorAll('.box');
let reset=document.querySelector('.reset');
let turnContainer=document.querySelector('.turn-change')
let winModal=document.querySelector('.modal')
let winMessage=document.querySelector('.win-message')
let playAgain=document.querySelector('.play-again')
let isGameOver=false
const ting=new Audio( 'mouse-click-5-381777.mp3')
const winAudio=new Audio('you-win-sfx-442128.mp3')
const drawAudio=new Audio('win-176035.mp3')
const starAudio=new Audio('086354_8-bit-arcade-video-game-start-sound-effect-gun-reload-and-jump-81124.mp3')

let turn='X'
const changeTurn=()=>{
    turn=turn==='X'?'0':'X'
}

const checkWin=()=>{
    const win=[[0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]]

    for(let i=0;i<win.length;i++){
        let indexes=win[i]
        if(boxes[indexes?.[0]].innerHTML===boxes[indexes?.[1]].innerHTML && boxes[indexes?.[1]].innerHTML===boxes[indexes?.[2]].innerHTML &&
        boxes[indexes?.[0]].innerHTML!==''
        ){
            let winner=boxes[indexes?.[0]].innerHTML;
            turnContainer.innerHTML= `${winner} won `;
            isGameOver=true
            winAudio.play()
            winMessage.innerHTML=`Player ${winner} won!`
            winModal.style.display='flex'
            playAgain.addEventListener('click',resetFunction)
        }
    }
}

for(let i=0;i<boxes.length;i++){
    boxes[i].addEventListener('click',(e)=>{
        if(e.target.innerHTML==='' && !isGameOver){
            e.target.innerHTML=turn
            changeTurn() 
            turnContainer.innerHTML=`Turn for ${turn}`;
            ting.currentTime=0
            ting.play()
            checkWin()
            checkForDraw()
            
        }
         
        
    })
      
        
}
const resetFunction=()=>{
    for(let i=0;i<boxes.length;i++){
        boxes[i].innerHTML='';
    }
    turn='X'
    isGameOver=false
    turnContainer.innerHTML='Turn for X'
    winModal.style.display='none'
    starAudio.play()

}

reset.addEventListener('click',()=>{
    resetFunction();
})

const checkForDraw=()=>{
    let anyBlocksEmpty=false;
    for(let i=0;i<boxes.length;i++){
        if(boxes[i].innerHTML===''){
            anyBlocksEmpty=true;
            break
        }
    }
    if(anyBlocksEmpty){
        return
    }
    if(!anyBlocksEmpty&&!isGameOver){
        isGameOver=true
        drawAudio.play()
        winMessage.innerHTML=`Game Draw!`
        winModal.style.display='flex'
        playAgain.addEventListener('click',resetFunction)
    }
}

