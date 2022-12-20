//var points=3.0;
//localStorage.setItem('myValue', points);
var points = parseInt(localStorage.getItem('myValue'));

if(isNaN(points)){
    localStorage.setItem("myValue", 4.0);
}

var stage = parseInt(localStorage.getItem('stage'));

if(isNaN(stage)){
    localStorage.setItem("stage", 0);
}
//FirstPage.html note: must reset and stop once it returns to FirstPage.html
function displayInstructions()
{
    alert("You have four lives. Choose the best option to survive the Earthquake and avoid losing your life.");
}


points = parseInt(localStorage.getItem('myValue'));
console.log(points);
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
    console.log(" We are here");
    let points = 4;
    localStorage.setItem('myValue', points);
    
    
    var stage = parseInt(localStorage.getItem('stage'));
    localStorage.setItem('stage', 0);
    
    goToNextPage('AutomaticLoss.html');
   // showpoints();
}
function reset_default()
{
    let points = 4; 
    localStorage.setItem('myValue', points);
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
    if(points <= 0)
    {
        resetpoints();

    }
   
}
function todo_1point()
{ 
    addToValue(1);
    /*goToNextPage('Points.html');*/
    if(points <= 0)
    {
        resetpoints();

    }
   
}

function todo_2points()
{ 
    addToValue(2);
    
   
}

function todo_3points()
{ 
    addToValue(3);
    goToNextPage('Points.html');
    if(points <= 0)
    {
        resetpoints();

    }
   
}
function submit_answer(e){
     ID = e.value;
    localStorage.setItem("myanswer", ID);
     
   
}

function submit_answer_next(){
   
    document.getElementById("next").setAttribute("class","hide");
    
     ID = localStorage.getItem("myanswer");
    
    if(isNaN(ID)){
    alert("select answer");
    }
    
     document.getElementById("a1").innerHTML = ''; 
     document.getElementById("a1").setAttribute("class","show");
 //    document.getElementById("a2").innerHTML = ''; //document.getElementById("a3").innerHTML = ''; 
   /* 
    if(ID ==1){
         addToValue(-1);
         var txt = "-1 point";
    document.getElementById("a1").innerHTML = txt; 
        
    }else if(ID ==2){
        
         addToValue(2);
         var txt = "+2 point";
    document.getElementById("a2").innerHTML = txt; 
        
    }else if(ID==3){
         addToValue(3);
         var txt = "+3 point";
    document.getElementById("a3").innerHTML = txt; 
    }
    */
   points =  addToValue(ID);
    
    document.getElementById("a1").innerHTML =  ID+" point";; 
  //  localStorage.setItem("myanswer", 0);
    
    setTimeout(function(){
      points = parseInt(localStorage.getItem('myValue'));

        if(points <= 0)
            {
                console.log(" my value : "+ points);
                resetpoints();

            } else{
                  goToNextPage('Points.html');
            }
    },3000);
   

}


function todo_minus2points()
{ 
    addToValue(-2);
    /*goToNextPage('Points.html');*/
    if(points <= 0)
    {
        resetpoints();

    }
   
}
function todo_minus3points()
{

    addToValue(-3);
    //goToNextPage('Points.html');
    if(points <= 0)
    {
        resetpoints();

    }
   
}


function todo_reset()
{
    /*goToNextPage('Points.html');*/
    resetpoints();
}

function ans1(){
    var element = document.getElementById("answer");
    var txt = "-1 point";
    document.getElementById("a1").innerHTML = txt; 
    /*var newpoints = localStorage.getItem('myValue');
    document.getElementById("a1").innerHTML = newpoints;*/
}
function ans2(){
    var element = document.getElementById("answer2");
    var txt = "+2 points";
    document.getElementById("a2").innerHTML = txt; 
    var newpoints = localStorage.getItem('myValue');
    document.getElementById("a2").innerHTML = newpoints;
}
function ans3(){
    var element = document.getElementById("answer3");
    var txt = "+3 points";
    document.getElementById("a3").innerHTML = txt; 
    var newpoints = localStorage.getItem('myValue');
    document.getElementById("a3").innerHTML = newpoints;
}

function change_next(){
    todo_minus3points();
    goToNextPage('Points.html');
                
    document.getElementById('container').addEventListener('click', function(evt){
        var target = evt.target;
        if(target.id === 'answer')
        {
            ans1();
            if(target.id = 'next')
            {
                todo_minus1point();
                goToNextPage('Points.html');
            }
        }
        if(target.id === 'answer2')
        {
            ans2();
            if(target.id = 'next')
            {
                todo_minus2points();
                goToNextPage('Points.html');
            }
        }
        if(target.id === 'answer3')
        {
            ans3();
            if(target.id = 'next')
            {
                todo_minus3points();
                goToNextPage('Points.html');
            }
        }
    }, false);
                
}


/* the move to next page functions works fine; fix the points system*/
var links = new Array();
//links[0] = "FirstPage.html";
links[0] = "Outside_2.0_RichterScale.html";
links[1] = "Outside_3.0_RichterScale.html";
links[2] = "Outside_4.0_RichterScale.html";
links[3] = "Outside_5.0_RichterScale.html";
links[4] = "Outside_6.0_RichterScale.html";
links[5] = "Outside_7.0_RichterScale.html";
links[6] = "Outside_8.0_RichterScale.html";
links[7] = "Congrats.html";
//links[8] = "Outside_9.0_RichterScale.html";

function openLink()
{
     var i = Math.floor(Math.random() * links.length);
   
    var stage = parseInt(localStorage.getItem('stage'));
    localStorage.setItem('stage', stage + 1);
     var stage = parseInt(localStorage.getItem('stage'));
  //  alert('stage   '+ stage + '   link '+ i);

   if(stage >= 5 && i==7 ){
       
        location.replace(links[i]);
       
    }else  if(stage < 5 && i==7){
         var i = Math.floor(Math.random() * links.length);
        location.replace(links[i]);
        
    }else{
        
    location.replace(links[i]);
    }
   
    localStorage.setItem('myValue', points);
   
    return false;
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
        //openLink();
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



function start_game(){
    localStorage.setItem("name", '');
    var name  = document.getElementById("name").value;
  
    if(name.length > 0){
          localStorage.setItem("name", name);
         goToNextPage('FirstPage.html')
         
    }else{
        alert("Please input your name");
    }
   
}

function display_name(){
   document.getElementById("username").innerHTML = localStorage.getItem("name","There");
}
