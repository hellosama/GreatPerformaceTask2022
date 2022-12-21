var points = parseInt(localStorage.getItem('myValue'));

if(isNaN(points)){
    localStorage.setItem("myValue", 4.0);
}

//Note: I used console.log to make it easier to track everything

points = parseInt(localStorage.getItem('myValue'));
console.log(points);

var houses_stage = parseInt(localStorage.getItem('houses_stage'));

if(isNaN(houses_stage))
{
    localStorage.setItem("houses_stage", 0);
}

console.log(" Point: " + points);

console.log(" houses_stage: "+ houses_stage);

function showpoints()
{
    ID = parseInt(localStorage.getItem("myanswer"));
    console.log("ID "+ ID);
    if(ID == 0)
    {
        document.getElementById("point").setAttribute("class","win-loss");
    }
    else if(ID > 0)
    {
        document.getElementById("point").setAttribute("class","win");
    }
    else
    {
          document.getElementById("point").setAttribute("class","loss");
    }
    document.getElementById("point").innerHTML = "Points = " + points;
    localStorage.setItem("myanswer", '');
    
    
}
function addToValue(number)
{
    var points_local= parseInt(localStorage.getItem('myValue'));
    console.log(" current point"+ points_local);
    points_local = parseInt(points_local) + parseInt (number);
    localStorage.setItem("myValue", points_local);
    console.log(" New point"+ points_local);
    return points_local;
}

function resetpoints() 
{
    
    localStorage.setItem('houses_stage', 0);
    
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


function todo_reset()
{
    goToNextPage('Points_for_house.html');
    resetpoints();
}

if(points == 0)
{
    goToNextPage('AutomaticLoss.html');
}

var houses = new Array();
//houses[0] = "FirstPage.html";
houses[0] = "House_2.0_RichterScale.html";
houses[1] = "House_3.0_RichterScale.html";
houses[2] = "House_4.0_RichterScale.html";
houses[3] = "House_5.0_RichterScale.html";
houses[4] = "House_6.0_RichterScale.html";
houses[5] = "House_7.0_RichterScale.html";
houses[6] = "House_8.0_RichterScale.html";
houses[7] = "House_9.0_RichterScale.html";
houses[8] = "Congrats.html";




function openLink_House()
{
    var i = Math.floor(Math.random() * houses.length);
    var stage = parseInt(localStorage.getItem('houses_stage'));
    localStorage.setItem('houses_stage', stage + 1);
    var stage = parseInt(localStorage.getItem('houses_stage'));
    if(stage >= 10 )
    {
        location.replace(houses[8]);
    }
    else
   if(stage >= 3 && i==8 )
   {
       
        location.replace(houses[i]);
       
    }
    else if(stage < 3 && i==8)
    {
        var i = Math.floor(Math.random() * houses.length);
      
        i = (i ==8)?0:i;
    
        location.replace(houses[i]);
        
    }
    else
    {
        location.replace(houses[i]);
    }
   
   
    localStorage.setItem('myValue', points);
   
    return false;
}

function house_submit_answer(e){
     ID = e.value;
    localStorage.setItem("myanswer", ID);
     
   
}

  
//Submit radio button answer
//there is a duration between being able to check the number of lives you have left
function house_submit_answer_next()
{
    document.getElementById("next").setAttribute("class","hide");
    ID = localStorage.getItem("myanswer");
    if(isNaN(ID))
    {
    alert("select answer");
    }
    
    document.getElementById("a1").innerHTML = ''; 
    points =  addToValue(ID);
    
    document.getElementById("a1").innerHTML =  ID+" point";; 
      document.getElementById("a1").setAttribute("class","show");
    setTimeout(function(){
      points = parseInt(localStorage.getItem('myValue'));

        if(points <= 0)
            {
                console.log(" my value : "+ points);
                resetpoints();

            } else{
                  goToNextPage('Points_for_house.html');
            }
    },3000);
   

}

//timer
var sec = 45;
var time = setInterval(myTimer, 1000);

//https://stackoverflow.com/questions/29971898/how-to-create-an-accurate-timer-in-javascript
function myTimer()
{
    document.getElementById('timer').innerHTML = sec + "seconds left";
    sec--;
    if(sec == -1)
    {
        clearInterval(time);
        alert("Time's up! You lost!");
        localStorage.setItem('houses_stage', 0);
        goToNextPage('AutomaticLoss.html');
    }
}

var quotes=new Array();
quotes[0]="<q>Fun Fact: Volcanoes can cause earthquakes</q>";
quotes[1]="<q>Fun Fact: Human activity caused the 2011 earthquake of Oklahoma</q>";
quotes[2]="<q>Fun Fact: Earthquakes take place on the moon and Mars</q>";
quotes[3]="<q>Fun Fact: Alaska is the most earthquake prone state</q>";
quotes[4]="<q>Fun Fact: Naturally occuring earthquakes are started by the movemnet of Earth's plates</q>";
quotes[5]="<q>Fun Fact: Earthquakes kill around 8,000 people per year.</q>";
quotes[6]="<q>Fun Fact: Largest Earthquake ever went up to a 9.5</q>";
quotes[7]="<q>Fun Fact: An average earthquake lasts around a minute</q>";
quotes[8]="<q>Fun Fact: In Japanese mythology, a giant catfish called Namazu is the reason these earthquakes occur</q>";
quotes[9]="<q>Fun Fact: More Earthquakes happen in the Northern hemisphere than the southern hemisphere</q>";
quotes[10]="<q>Fun Fact: The word tectonic is derived from texture</q>";


function getQuote(){
        let output = "";
        let quotesIndex = Math.floor(Math.random() * quotes.length);
        output += quotes[quotesIndex] + "<br>";

        document.getElementById("result").innerHTML = output;
}