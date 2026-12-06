import {siteConfig} from "./site";
export type TeamMember={id:string;name:string;role:string;bio:string;skills:string[];image:string;social?:{instagram?:string;linkedin?:string};placeholder:boolean};
export const team:TeamMember[]=[{id:"kartik-shigli",name:siteConfig.contact.leadCreative,role:"Lead Creative",bio:"Leads photography and cinematography at The Visual Kaarigar.",skills:[],image:"",social:{instagram:siteConfig.social.instagram},placeholder:false}];
// Add the remaining three profiles only when names, roles and photographs are supplied.

