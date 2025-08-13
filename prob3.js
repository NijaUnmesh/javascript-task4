// *    #    *    #
// *    #    *    #
// *    #    *    #
// *    #    *    #

for(let i=1;i<=4;i++){
    str=""
    for(let j=1;j<=4;j++){
        if(j%2==0){
            str=str+'#  '
        }
        else{
            str=str+'*  '
        }
    }
    console.log(str)
}