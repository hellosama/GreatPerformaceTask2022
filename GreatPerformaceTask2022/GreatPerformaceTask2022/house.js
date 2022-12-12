//var points=3.0;
//localStorage.setItem('myValue', points);
var points = parseInt(localStorage.getItem('myValue'));

if(isNaN(points)){
    localStorage.setItem("myValue", 4.0);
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

var houses = new Array();
houses[0] = "FirstPage.html";
houses[1] = "House_2.0_RichterScale.html";
houses[2] = "House.0_RichterScale.html";
houses[3] = "House_4.0_RichterScale.html";
houses[4] = "House_5.0_RichterScale.html";
houses[5] = "House_6.0_RichterScale.html";
houses[6] = "House_7.0_RichterScale.html";
houses[7] = "House_8.0_RichterScale.html";
houses[8] = "House_9.0_RichterScale.html";

function openLink_House()
{
    var i = Math.floor(Math.random() * houses.length);
    location.replace(houses[i]);
    return false;
    
}

