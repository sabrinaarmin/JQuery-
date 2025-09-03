// JQ
$(document).ready(function(){
   //alert("Hello World");
   //$('button').click(function(){
   // alert("Hello World!");
   //});
    // $('button').mouseover(function(){
   // alert("Hello World!");
   //});
   $("#btn").on('click',function(){
      alert('Hello World');
   })
   $("#btn").on('mouseover',function(){
      alert('Hello World');
   })
  // $('#hide').on('click',function(){
      //$('h3').hide();
   //})
   //$('#show').on('click',function(){
     // $('h3').show();
   //})
   //$('#toggle').on('click',function(){
      //$('h3').toggle(2000);
   //})
   $('#hide').on('click',function(){
      $('h3').fadeOut();
   })
   $('#show').on('click',function(){
      $('h3').fadeIn();
   })
   $('#toggle').on('click',function(){
      $('h3').fadeToggle(330);
   })
   $('.question').on('click',function(){
      $('.answer').slideToggle();
   })
   

});