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

var houses_stage = parseInt(localStorage.getItem('houses_stage'));

if(isNaN(houses_stage)){
    localStorage.setItem("houses_stage", 0);
}

console.log(" Point: "+ points);

console.log(" houses_stage: "+ houses_stage);

function showpoints()
{
      ID = parseInt(localStorage.getItem("myanswer"));
    console.log("ID "+ ID);
     if(ID == 0){
        document.getElementById("point").setAttribute("class","win-loss");
    }else if(ID > 0){
        document.getElementById("point").setAttribute("class","win");
    }else{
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
function todo_0points()
{ 
    addToValue(0);
    goToNextPage('Points_for_house.html');
   
}
function todo_1point()
{ 
    addToValue(1);
    goToNextPage('Points_for_house.html');
   
}

function todo_2points()
{ 
    addToValue(2);
    goToNextPage('Points_for_house.html');
   
}

function todo_3points()
{ 
    addToValue(3);
    goToNextPage('Points_for_house.html');
   
}

function todo_minus1point()
{ 
    addToValue(-1);
    goToNextPage('Points_for_house.html');
   
}

function todo_minus2points()
{ 
    addToValue(-2);
    goToNextPage('Points_for_house.html');
   
}
function todo_minus3points()
{ 
    addToValue(-3);
    goToNextPage('Points_for_house.html');
   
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
    location.replace(houses[i]);
    return false;
    
}


function openLink_House()
{
     var i = Math.floor(Math.random() * houses.length);
   
    var houses_stage = parseInt(localStorage.getItem('houses_stage'));
    localStorage.setItem('houses_stage', houses_stage + 1);
     var houses_stage = parseInt(localStorage.getItem('houses_stage'));
  //  alert('stage   '+ stage + '   link '+ i);

    
    
console.log(" i: "+ i);

console.log(" houses_stage: "+ houses_stage);
   if(houses_stage >= 5 && i==8 ){
       
        location.replace(houses[i]);
       
    }else  if(houses_stage < 5 && i==8){
         var i = Math.floor(Math.random() * houses.length);
        location.replace(houses[i]);
        
    }else{
        
    location.replace(houses[i]);
    }
   
    localStorage.setItem('myValue', points);
   
    return false;
}

function house_submit_answer(e){
     ID = e.value;
    localStorage.setItem("myanswer", ID);
     
   
}

  
   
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
  //  localStorage.setItem("myanswer", 0);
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

//used stackoverflow website for this
function myTimer()
{
    document.getElementById('timer').innerHTML = sec + "seconds left";
    sec--;
    if(sec == -1)
    {
        clearInterval(time);
        alert("Time's up! :( ");
        localStorage.setItem('houses_stage', 0);
        goToNextPage('AutomaticLoss.html');
    }
}
var quotes=new Array();
quotes[0]="<q>Fun Fact: They are scary</q>";
quotes[1]="<q>Fun Fact: They are terrifying!</q>";
quotes[2]="<q>Fun Fact: I can't wait for APCS Principles!</q>";
quotes[3]="<q>Fun Fact: I wish that APCS Principles met 7 days a week!</q>";
quotes[4]="<q>Fun Fact: APCS Principles is nonstop fun!</q>";
quotes[5]="<q>Fun Fact: I'm so lucky; I take APCS Principles!</q>";
quotes[6]="<q>Fun Fact: APCS Principles makes my day fabulous!</q>";
quotes[7]="<q>Fun Fact: I wish APCS Principles lasted all day!</q>";
quotes[8]="<q>Fun Fact: Do you know what's more fun than Disneyland? APCS Principles!</q>";
quotes[9]="<q>Fun Fact: APCS Principles is my happy place!</q>";
quotes[10]="<q>Fun Fact: Mr. DeRuiter rarely knows what he's talking about.</q>";


function getQuote(){
        let output = "";
        let quotesIndex = Math.floor(Math.random() * quotes.length);
        output += quotes[quotesIndex] + "<br>";
    //    let namesIndex = Math.floor(Math.random() * names.length);
    //    output += " - " + names[namesIndex] + "<br>";
        document.getElementById("result").innerHTML = output;
}