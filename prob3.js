for(i=1;i<=5;i++){
    str=""
    for(j=1;j<=5;j++){
        if(i==1||i==5||j==1||j==5||(i-j)==0||(i-j)==2||(j-i)==2){
            str=str+"* "
        }
        else{
            str=str+"  "
        }
    }
    console.log(str)
}