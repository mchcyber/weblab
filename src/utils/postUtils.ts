export const getPostColorFromCategory = (category: string) => {
   switch(category)  {
    case 'Technology' : return "lime";
    case 'Design' : return 'cyan' ; 
    case 'Responsive' : return "violet" ; 
    default : 
    return 'fuchsia'
   }
}