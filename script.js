const ipl = [
  {
    team: 'CSK',
    primary: 'gold',
    secondary: 'blue',
    logo: 'https://i.pinimg.com/736x/7e/75/f3/7e75f3810b308cd0a239e3654d975900.jpg'
  },
  {
    team: 'MI',
    primary: 'blue',
    secondary: 'gold',
    logo: 'https://i.pinimg.com/736x/77/0e/ea/770eea8ad62d9277897f15f7a6a760b2.jpg'
  },
  {
    team: 'RCB',
    primary: 'black',
    secondary: 'red',
    logo: 'https://i.pinimg.com/736x/54/96/c3/5496c328d02c848b352190a0eee94dc1.jpg'
  },
  {
    team: 'KKR',
    primary: 'purple',
    secondary: 'gold',
    logo: 'https://i.pinimg.com/1200x/c8/e9/e6/c8e9e65d1d2f9d2472dd64a875c5c238.jpg'
  },
  {
    team: 'SRH',
    primary: 'orange',
    secondary: 'red',
    logo: 'https://i.pinimg.com/1200x/e9/92/b0/e992b0ae3135122a161d63fe3c59a77f.jpg'
  },
  {
    team: 'RR',
    primary: 'pink',
    secondary: 'blue',
    logo: 'https://i.pinimg.com/1200x/c1/28/07/c12807aaf650f43a0aa9720dd64a14d5.jpg'
  },
  {
    team: 'GT',
    primary: 'navy',
    secondary: 'gold',
    logo: 'https://i.pinimg.com/1200x/1c/33/97/1c339749f5940d5ef992c68b5712b91d.jpg'
  },
  {
    team: 'LSG',
    primary: 'skyblue',
    secondary: 'orange',
    logo: 'https://i.pinimg.com/736x/22/1b/22/221b22e1fb4db942d55a590eed0849b3.jpg'
  },
  {
    team: 'DC',
    primary: 'blue',
    secondary: 'red',
    logo: 'https://i.pinimg.com/736x/33/4b/91/334b919fa90c6fa71e276c974044bb18.jpg'
  },
  {
    team: 'PBKS',
    primary: 'crimson',
    secondary: 'silver',
    logo: 'https://i.pinimg.com/1200x/ad/c5/fe/adc5fe8570e3fbe976e743c7589cf719.jpg'
  }
];


const btn1 = document.querySelector('#btnGuess');
const btn2 = document.querySelector('#repbtn');
const h2 = document.querySelector('h2');
const result = document.querySelector('#result');
const box = document.querySelector('#box');
const inp = document.querySelector('input');
const ans = document.querySelector('#ans');
const myg = document.querySelector('#myguess');
const win = document.querySelector('#win');

function replay(){
  location.reload();
}

btn1.addEventListener('click',function(){
  let r = Math.floor(Math.random()*ipl.length);
  h2.innerHTML = ipl[r].team;
  let {logo}=ipl[r];

  if(inp.value.trim() === '') alert('Please enter a team name');
  else if(inp.value.toUpperCase().trim() === ipl[r].team){
    alert('Congratulations Correct guess');
    btn1.style.display = 'none';
    ans.style.display = 'inherit';
    inp.style.display = 'none';
    myg.textContent = `Your Guess : ${inp.value.toUpperCase()}`;
    win.textContent = `Winner : ${ipl[r].team}`;

    result.style.backgroundImage = `url(${logo})`;
    result.style.backgroundSize = 'cover';
    result.style.backgroundPosition = 'center';

    box.style.backgroundColor = ipl[r].primary;
    box.style.display = 'inherit';
    btn2.style.display = 'inherit';
    btn2.addEventListener('click',()=>replay());
  }
  else{
    alert('Better luck next time');
    inp.style.display = 'none';
    btn1.style.display = 'none';
    ans.style.display = 'inherit';
    myg.textContent = `Your Guess : ${inp.value.toUpperCase()}`;
    win.textContent = `Winner : ${ipl[r].team}`;
    result.style.backgroundImage = `url(${logo})`;
    result.style.backgroundSize = 'cover';
    result.style.backgroundPosition = 'center';

    box.style.backgroundColor = ipl[r].primary;
    box.style.display = 'inherit';
    btn2.style.display = 'inherit';
    btn2.addEventListener('click',()=>replay());
  }
})