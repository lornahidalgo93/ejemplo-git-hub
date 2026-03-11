$(document).ready(function(){


    $("#lista").css("color","red");


$("#agregar").click(()=>{
let texto = $("#input").val();
if(texto===""){
    alert("debes escribir algo primero");

}else{
    $("#lista").append("<li>" + texto +"</li>");
$("#input").val();
}

});
$("#lista li").css("color","green");
$("#ocultar").click(function (){
$("#lista").toggle();
if($(this).text ()==="Mostrar Lista"){
    $(this).text ("Ocultar Lista");

}else{
$(this).text ("Mostrar Lista");
}
})

});