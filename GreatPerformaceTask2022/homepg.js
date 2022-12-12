//var points=3.0;
//localStorage.setItem('myValue', points);
var points = parseInt(localStorage.getItem('myValue'));

if(isNaN(points)){
    localStorage.setItem("myValue", 4.0);
}


function displayInstructions()
{
    alert("You have three lives. Choose the best option to survive the Earthquake and avoid losing your life.");
}


points = parseInt(localStorage.getItem('myValue'));
//var points = localStorage.getItem('myValue');
//alert(points);
//var points=4;

console.log(points);
function showpoints()
{
    document.getElementById("point").innerHTML = "Points = " + points;
}
function addToValue(number)
{
     var points_local= parseInt(localStorage.getItem('myValue'));
    points_local += number;
    localStorage.setItem("myValue", points_local);
   
}

function resetpoints() 
{
    let points = 0;
    localStorage.setItem('myValue', points);
    goToNextPage('AutomaticLoss.html');
   // showpoints();
}

function goToNextPage(nextPage)
{
  /*  var points = parseInt(localStorage.getItem('myValue'));

    if(points == 'NaN'){
        console.log("i am here");
       points = 3.0;
    }
    localStorage.setItem("myValue", points);
    
    temp = parseInt(localStorage.getItem('myValue'));
    temp = temp + 1;
    console.log(temp);
    localStorage.setItem("myValue", temp);*/
    window.location.href = nextPage;
    //location.replacePage(nextPage);
}

function todo_0points()
{ 
    addToValue(0);
    goToNextPage('Points.html');
   
}
function todo_1point()
{ 
    addToValue(1);
    goToNextPage('Points.html');
   
}

function todo_2points()
{ 
    addToValue(2);
    goToNextPage('Points.html');
   
}

function todo_3points()
{ 
    addToValue(3);
    goToNextPage('Points.html');
   
}

function todo_minus1point()
{ 
    addToValue(-1);
    goToNextPage('Points.html');
   
}

function todo_minus2points()
{ 
    addToValue(-2);
    goToNextPage('Points.html');
   
}
function todo_minus3points()
{ 
    addToValue(-3);
    goToNextPage('Points.html');
   
}


function todo_reset()
{
    goToNextPage('Points.html');
    resetpoints();
}

if(points == 0)
{
    goToNextPage('AutomaticLoss.html');
}

/* the move to next page functions works fine; fix the points system*/
var links = new Array();
links[0] = "FirstPage.html";
links[1] = "Outside_2.0_RichterScale.html";
links[2] = "Outside_3.0_RichterScale.html";
links[3] = "Outside_4.0_RichterScale.html";
links[4] = "Outside_5.0_RichterScale.html";
links[5] = "Outside_6.0_RichterScale.html";
links[6] = "Outside_7.0_RichterScale.html";
links[7] = "Outside_8.0_RichterScale.html";
links[8] = "Outside_9.0_RichterScale.html";

function openLink()
{
    var i = Math.floor(Math.random() * links.length);
    location.replace(links[i]);
    localStorage.setItem('myValue', points);
    return false;
}



/* 
//timer
var sec = 45;
var time = setInterval(myTimer, 1000);

//used stackoverflow website for this
function myTimer()
{
    document.getElementById('timer').innerHTML = sec + "seconds left";
    sec--;
    if(sec == -1)
    {
        clearInterval(time);
        alert("Time's up! :( ");
    }
}
*/
/*
 function allowDrop(ev)
    {
      ev.preventDefault();
    }
    
    function drag(ev)
    {
      ev.dataTransfer.setData("Text",ev.target.id);
    }
      
    function drop(ev)
    {
      ev.preventDefault();
      var data=ev.dataTransfer.getData("Text");
      
      if(ev.target.getAttribute('data-drop') == data)
        ev.target.appendChild(document.getElementById(data));
  
}
*/



//dragging game; I will edit this, but it's not working right now so I kept the original code.
//Citation: https://github.com/TylerPottsDev/drag-n-drop/blob/master/main.js
const list_items = document.querySelectorAll('.list-item'); //assign list_items to .list-item div
const lists = document.querySelectorAll('.list'); //assign list(2 empty boxes) inside .list div

let draggedItem = null;

for (let i = 0; i < list_items.length; i++) {
	const item = list_items[i];

	item.addEventListener('dragstart', function () {
		draggedItem = item;
		setTimeout(function () {
			item.style.display = 'none';
		}, 2)
	});

	item.addEventListener('dragend', function () {
		setTimeout(function () {
			draggedItem.style.display = 'inline-block';
			draggedItem = null;
		}, 2);
	})

	for (let j = 0; j < lists.length; j++) {
		const list = lists[j];

		list.addEventListener('dragover', function (e) {
			e.preventDefault();
		});
		
		list.addEventListener('dragenter', function (e) {
			e.preventDefault();
		});

		list.addEventListener('dragleave', function (e) {
		});

		list.addEventListener('drop', function (e) {
			console.log('drop');
			this.append(draggedItem);
		});
	}
}


