for(i=1;i<=5;i++){
    str=""
    for(j=1;j<=9;j++){
        if((i+j==6)||(j-i==4)||(i==5)){
            str=str+'* '
        }
        else{
            str=str+"  "
        }
    }
    console.log(str)
}