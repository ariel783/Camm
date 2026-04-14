Webcam.set({
width:300,height:200,image_format:"jpeg",jpeg_quality:90
})
Webcam.attach("#Divlet")
function U(){
Webcam.snap(function(id_i)
{
document.getElementById("fold").innerHTML=
"<img id='img_tomada'src= '"+ id_i +"'>"
}
)
}
const GC=ml5.imageClassifier("https://teachablemachine.withgoogle.com/models/7CTsRzafm/model.json",

)