let inc_btn = document.querySelector('#inc_btn');
let dec_btn = document.querySelector('#dec_btn');
let num_disp = document.querySelector('.num_disp');
let warn = document.querySelector('.warn');
let nums = 0;


function up(){
    nums++;
    num_disp.textContent  =  nums;
    warn.style.color = 'black';
}

function down(){
    if(nums>0){
        nums--;
        num_disp.textContent = nums;
    }
    else{
        warn.style.color = 'red';
    }
}
inc_btn.addEventListener('click', up);
dec_btn.addEventListener('click', down);

window.addEventListener('keydown', (event) => {
    if (event.key === "ArrowUp") {
        up();
    } else if (event.key === "ArrowDown") {
        down();
    }
});