import Link from "next/link";
import { siteConfig } from "@/content/site";
import { featuredWorkCategories } from "@/content/work-categories";
import { ThemeToggle } from "./ThemeToggle";
import { FooterFilm } from "./FooterFilm";

const landscape = {
  video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260901_122529_931c22c8-8d2d-47c0-ad51-b97f56a91e42.mp4",
  poster: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4f690bd1-881a-4192-82f2-d714d34c8fb9.png",
};

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5H7Zm0 2h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm10.5 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" /></svg>;
}

export function Footer() {
  return (
    <footer id="site-footer" className="studio-footer landscape-footer" aria-label="The Visual Kaarigar">
      <FooterFilm {...landscape} />
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="footer-brand-lockup" href="/" aria-label="The Visual Kaarigar home">
              <svg className="footer-brand-mark" viewBox="0 0 366 220" fill="currentColor" aria-hidden="true"><path d="M212 3h39v1h-39zM212 4h39v1h-39zM212 5h39v1h-39zM212 6h39v1h-39zM212 7h39v1h-39zM212 8h39v1h-39zM212 9h39v1h-39zM212 10h39v1h-39zM212 11h39v1h-39zM212 12h39v1h-39zM212 13h39v1h-39zM212 14h39v1h-39zM212 15h39v1h-39zM212 16h39v1h-39zM212 17h39v1h-39zM212 18h39v1h-39zM212 19h39v1h-39zM212 20h39v1h-39zM212 21h39v1h-39zM212 22h39v1h-39zM212 23h39v1h-39zM65 24h2v1h-2zM212 24h39v1h-39zM63 25h4v1h-4zM212 25h39v1h-39zM62 26h5v1h-5zM212 26h39v1h-39zM61 27h6v1h-6zM212 27h39v1h-39zM59 28h8v1h-8zM212 28h39v1h-39zM58 29h9v1h-9zM212 29h39v1h-39zM56 30h11v1h-11zM212 30h39v1h-39zM55 31h12v1h-12zM212 31h39v1h-39zM54 32h13v1h-13zM212 32h39v1h-39zM52 33h15v1h-15zM212 33h39v1h-39zM51 34h16v1h-16zM212 34h39v1h-39zM50 35h17v1h-17zM212 35h39v1h-39zM48 36h19v1h-19zM212 36h39v1h-39zM47 37h20v1h-20zM212 37h39v1h-39zM45 38h22v1h-22zM212 38h39v1h-39zM44 39h23v1h-23zM212 39h39v1h-39zM43 40h24v1h-24zM212 40h39v1h-39zM41 41h26v1h-26zM212 41h39v1h-39zM40 42h27v1h-27zM212 42h39v1h-39zM38 43h29v1h-29zM212 43h39v1h-39zM37 44h30v1h-30zM212 44h39v1h-39zM36 45h31v1h-31zM212 45h39v1h-39zM34 46h33v1h-33zM212 46h39v1h-39zM33 47h34v1h-34zM212 47h39v1h-39zM32 48h35v1h-35zM212 48h39v1h-39zM30 49h37v1h-37zM212 49h39v1h-39zM29 50h38v1h-38zM212 50h39v1h-39zM28 51h39v1h-39zM212 51h39v1h-39zM27 52h40v1h-40zM212 52h39v1h-39zM27 53h40v1h-40zM212 53h39v1h-39zM27 54h40v1h-40zM212 54h39v1h-39zM27 55h40v1h-40zM212 55h39v1h-39zM27 56h40v1h-40zM212 56h39v1h-39zM27 57h40v1h-40zM212 57h39v1h-39zM27 58h40v1h-40zM212 58h39v1h-39zM27 59h40v1h-40zM212 59h39v1h-39zM27 60h40v1h-40zM212 60h39v1h-39zM27 61h40v1h-40zM212 61h39v1h-39zM27 62h40v1h-40zM212 62h39v1h-39zM27 63h40v1h-40zM212 63h39v1h-39zM27 64h40v1h-40zM212 64h39v1h-39zM27 65h40v1h-40zM212 65h39v1h-39zM27 66h40v1h-40zM212 66h39v1h-39zM27 67h40v1h-40zM212 67h39v1h-39zM27 68h40v1h-40zM212 68h39v1h-39zM27 69h40v1h-40zM212 69h39v1h-39zM6 70h114v1h-114zM183 70h68v1h-68zM311 70h48v1h-48zM6 71h114v1h-114zM183 71h68v1h-68zM310 71h48v1h-48zM6 72h115v1h-115zM182 72h69v1h-69zM309 72h48v1h-48zM6 73h115v1h-115zM182 73h69v1h-69zM307 73h49v1h-49zM6 74h116v1h-116zM181 74h70v1h-70zM306 74h49v1h-49zM6 75h116v1h-116zM181 75h70v1h-70zM305 75h49v1h-49zM6 76h117v1h-117zM180 76h71v1h-71zM304 76h49v1h-49zM6 77h117v1h-117zM180 77h71v1h-71zM303 77h49v1h-49zM6 78h118v1h-118zM180 78h71v1h-71zM302 78h49v1h-49zM6 79h118v1h-118zM179 79h72v1h-72zM301 79h49v1h-49zM6 80h119v1h-119zM179 80h72v1h-72zM300 80h49v1h-49zM6 81h119v1h-119zM178 81h73v1h-73zM299 81h49v1h-49zM6 82h120v1h-120zM178 82h73v1h-73zM298 82h49v1h-49zM6 83h120v1h-120zM177 83h74v1h-74zM297 83h49v1h-49zM6 84h121v1h-121zM177 84h74v1h-74zM296 84h49v1h-49zM6 85h121v1h-121zM176 85h75v1h-75zM295 85h48v1h-48zM6 86h122v1h-122zM176 86h75v1h-75zM294 86h48v1h-48zM6 87h122v1h-122zM176 87h75v1h-75zM293 87h48v1h-48zM6 88h123v1h-123zM175 88h76v1h-76zM291 88h49v1h-49zM6 89h123v1h-123zM175 89h76v1h-76zM290 89h49v1h-49zM6 90h124v1h-124zM174 90h77v1h-77zM289 90h49v1h-49zM6 91h124v1h-124zM174 91h37v1h-37zM212 91h39v1h-39zM288 91h49v1h-49zM6 92h125v1h-125zM173 92h38v1h-38zM212 92h39v1h-39zM287 92h49v1h-49zM6 93h125v1h-125zM173 93h37v1h-37zM212 93h39v1h-39zM286 93h49v1h-49zM6 94h126v1h-126zM172 94h38v1h-38zM212 94h39v1h-39zM285 94h49v1h-49zM6 95h126v1h-126zM172 95h37v1h-37zM212 95h39v1h-39zM284 95h49v1h-49zM6 96h127v1h-127zM172 96h37v1h-37zM212 96h39v1h-39zM283 96h49v1h-49zM6 97h127v1h-127zM171 97h37v1h-37zM212 97h39v1h-39zM282 97h48v1h-48zM6 98h128v1h-128zM171 98h37v1h-37zM212 98h39v1h-39zM281 98h48v1h-48zM6 99h128v1h-128zM170 99h37v1h-37zM212 99h39v1h-39zM280 99h48v1h-48zM6 100h129v1h-129zM170 100h37v1h-37zM212 100h39v1h-39zM279 100h48v1h-48zM6 101h129v1h-129zM169 101h37v1h-37zM212 101h39v1h-39zM278 101h48v1h-48zM6 102h130v1h-130zM169 102h37v1h-37zM212 102h39v1h-39zM276 102h49v1h-49zM6 103h130v1h-130zM168 103h37v1h-37zM212 103h39v1h-39zM275 103h49v1h-49zM6 104h131v1h-131zM168 104h37v1h-37zM212 104h39v1h-39zM274 104h49v1h-49zM6 105h131v1h-131zM168 105h36v1h-36zM212 105h39v1h-39zM273 105h49v1h-49zM27 106h40v1h-40zM95 106h43v1h-43zM167 106h37v1h-37zM212 106h39v1h-39zM272 106h49v1h-49zM27 107h40v1h-40zM96 107h42v1h-42zM167 107h36v1h-36zM212 107h39v1h-39zM271 107h49v1h-49zM27 108h40v1h-40zM96 108h43v1h-43zM166 108h37v1h-37zM212 108h39v1h-39zM270 108h49v1h-49zM27 109h40v1h-40zM97 109h42v1h-42zM166 109h36v1h-36zM212 109h39v1h-39zM269 109h49v1h-49zM27 110h40v1h-40zM98 110h42v1h-42zM165 110h37v1h-37zM212 110h39v1h-39zM268 110h48v1h-48zM27 111h40v1h-40zM98 111h42v1h-42zM165 111h37v1h-37zM212 111h39v1h-39zM267 111h48v1h-48zM27 112h40v1h-40zM98 112h43v1h-43zM164 112h37v1h-37zM212 112h39v1h-39zM266 112h48v1h-48zM27 113h40v1h-40zM99 113h42v1h-42zM164 113h37v1h-37zM212 113h39v1h-39zM265 113h48v1h-48zM27 114h40v1h-40zM100 114h42v1h-42zM164 114h36v1h-36zM212 114h39v1h-39zM264 114h48v1h-48zM27 115h40v1h-40zM100 115h42v1h-42zM163 115h37v1h-37zM212 115h39v1h-39zM263 115h48v1h-48zM27 116h40v1h-40zM101 116h42v1h-42zM163 116h36v1h-36zM212 116h39v1h-39zM261 116h49v1h-49zM27 117h40v1h-40zM101 117h42v1h-42zM162 117h37v1h-37zM212 117h39v1h-39zM260 117h49v1h-49zM27 118h40v1h-40zM102 118h42v1h-42zM162 118h36v1h-36zM212 118h39v1h-39zM259 118h49v1h-49zM27 119h40v1h-40zM102 119h42v1h-42zM161 119h37v1h-37zM212 119h39v1h-39zM258 119h49v1h-49zM27 120h40v1h-40zM103 120h42v1h-42zM161 120h36v1h-36zM212 120h39v1h-39zM257 120h49v1h-49zM27 121h40v1h-40zM103 121h42v1h-42zM160 121h37v1h-37zM212 121h39v1h-39zM256 121h49v1h-49zM27 122h40v1h-40zM104 122h42v1h-42zM160 122h36v1h-36zM212 122h39v1h-39zM255 122h49v1h-49zM27 123h40v1h-40zM104 123h42v1h-42zM160 123h36v1h-36zM212 123h39v1h-39zM254 123h48v1h-48zM27 124h40v1h-40zM105 124h42v1h-42zM159 124h36v1h-36zM212 124h39v1h-39zM253 124h48v1h-48zM27 125h40v1h-40zM105 125h42v1h-42zM159 125h36v1h-36zM212 125h88v1h-88zM27 126h40v1h-40zM106 126h42v1h-42zM158 126h36v1h-36zM212 126h87v1h-87zM27 127h40v1h-40zM106 127h42v1h-42zM158 127h36v1h-36zM212 127h86v1h-86zM27 128h40v1h-40zM107 128h42v1h-42zM157 128h36v1h-36zM212 128h85v1h-85zM27 129h40v1h-40zM108 129h41v1h-41zM157 129h36v1h-36zM212 129h84v1h-84zM27 130h40v1h-40zM108 130h42v1h-42zM156 130h36v1h-36zM212 130h83v1h-83zM27 131h40v1h-40zM109 131h41v1h-41zM156 131h36v1h-36zM212 131h82v1h-82zM27 132h40v1h-40zM109 132h42v1h-42zM156 132h35v1h-35zM212 132h81v1h-81zM27 133h40v1h-40zM110 133h41v1h-41zM155 133h36v1h-36zM212 133h80v1h-80zM27 134h40v1h-40zM110 134h42v1h-42zM155 134h35v1h-35zM212 134h79v1h-79zM27 135h40v1h-40zM111 135h41v1h-41zM154 135h36v1h-36zM212 135h78v1h-78zM27 136h40v1h-40zM111 136h42v1h-42zM154 136h35v1h-35zM212 136h78v1h-78zM27 137h40v1h-40zM112 137h77v1h-77zM212 137h79v1h-79zM27 138h40v1h-40zM112 138h76v1h-76zM212 138h80v1h-80zM27 139h40v1h-40zM113 139h75v1h-75zM212 139h81v1h-81zM27 140h40v1h-40zM113 140h74v1h-74zM212 140h82v1h-82zM27 141h40v1h-40zM114 141h73v1h-73zM212 141h83v1h-83zM27 142h40v1h-40zM114 142h72v1h-72zM212 142h84v1h-84zM27 143h40v1h-40zM115 143h71v1h-71zM212 143h85v1h-85zM27 144h40v1h-40zM115 144h71v1h-71zM212 144h86v1h-86zM27 145h40v1h-40zM116 145h69v1h-69zM212 145h87v1h-87zM27 146h40v1h-40zM117 146h68v1h-68zM212 146h88v1h-88zM27 147h40v1h-40zM117 147h67v1h-67zM212 147h89v1h-89zM27 148h40v1h-40zM118 148h66v1h-66zM212 148h90v1h-90zM27 149h40v1h-40zM118 149h65v1h-65zM212 149h91v1h-91zM27 150h40v1h-40zM119 150h64v1h-64zM212 150h92v1h-92zM27 151h40v1h-40zM119 151h63v1h-63zM212 151h93v1h-93zM27 152h40v1h-40zM120 152h62v1h-62zM212 152h94v1h-94zM27 153h40v1h-40zM120 153h61v1h-61zM212 153h95v1h-95zM27 154h40v1h-40zM121 154h60v1h-60zM212 154h96v1h-96zM27 155h40v1h-40zM121 155h59v1h-59zM212 155h97v1h-97zM27 156h40v1h-40zM122 156h58v1h-58zM212 156h98v1h-98zM27 157h40v1h-40zM122 157h57v1h-57zM212 157h99v1h-99zM28 158h40v1h-40zM123 158h56v1h-56zM212 158h100v1h-100zM28 159h40v1h-40zM123 159h55v1h-55zM212 159h101v1h-101zM28 160h41v1h-41zM124 160h54v1h-54zM212 160h102v1h-102zM28 161h41v1h-41zM124 161h53v1h-53zM212 161h50v1h-50zM263 161h52v1h-52zM28 162h42v1h-42zM125 162h52v1h-52zM212 162h49v1h-49zM264 162h52v1h-52zM28 163h42v1h-42zM125 163h51v1h-51zM212 163h48v1h-48zM265 163h52v1h-52zM28 164h43v1h-43zM126 164h50v1h-50zM212 164h47v1h-47zM266 164h52v1h-52zM29 165h43v1h-43zM127 165h48v1h-48zM212 165h46v1h-46zM267 165h52v1h-52zM29 166h44v1h-44zM127 166h48v1h-48zM212 166h45v1h-45zM268 166h52v1h-52zM29 167h45v1h-45zM128 167h46v1h-46zM212 167h44v1h-44zM269 167h52v1h-52zM29 168h47v1h-47zM128 168h46v1h-46zM212 168h42v1h-42zM270 168h52v1h-52zM30 169h48v1h-48zM129 169h44v1h-44zM212 169h41v1h-41zM271 169h52v1h-52zM30 170h49v1h-49zM129 170h44v1h-44zM212 170h40v1h-40zM272 170h52v1h-52zM30 171h52v1h-52zM130 171h42v1h-42zM212 171h40v1h-40zM274 171h51v1h-51zM31 172h54v1h-54zM130 172h42v1h-42zM212 172h39v1h-39zM274 172h52v1h-52zM31 173h58v1h-58zM131 173h40v1h-40zM212 173h39v1h-39zM275 173h52v1h-52zM31 174h68v1h-68zM131 174h40v1h-40zM212 174h39v1h-39zM276 174h52v1h-52zM32 175h67v1h-67zM132 175h38v1h-38zM212 175h39v1h-39zM278 175h51v1h-51zM32 176h67v1h-67zM132 176h38v1h-38zM212 176h39v1h-39zM279 176h51v1h-51zM33 177h66v1h-66zM133 177h36v1h-36zM212 177h39v1h-39zM280 177h51v1h-51zM33 178h66v1h-66zM133 178h36v1h-36zM212 178h39v1h-39zM281 178h51v1h-51zM34 179h65v1h-65zM134 179h35v1h-35zM212 179h39v1h-39zM282 179h51v1h-51zM34 180h65v1h-65zM134 180h34v1h-34zM212 180h39v1h-39zM283 180h51v1h-51zM35 181h64v1h-64zM135 181h33v1h-33zM212 181h39v1h-39zM284 181h51v1h-51zM35 182h64v1h-64zM135 182h32v1h-32zM212 182h39v1h-39zM285 182h51v1h-51zM36 183h63v1h-63zM136 183h31v1h-31zM212 183h39v1h-39zM286 183h51v1h-51zM37 184h62v1h-62zM136 184h30v1h-30zM212 184h39v1h-39zM287 184h51v1h-51zM37 185h62v1h-62zM137 185h29v1h-29zM212 185h39v1h-39zM288 185h51v1h-51zM38 186h61v1h-61zM138 186h27v1h-27zM212 186h39v1h-39zM289 186h51v1h-51zM39 187h60v1h-60zM138 187h27v1h-27zM212 187h39v1h-39zM290 187h51v1h-51zM40 188h59v1h-59zM139 188h25v1h-25zM212 188h39v1h-39zM291 188h51v1h-51zM40 189h59v1h-59zM139 189h25v1h-25zM212 189h39v1h-39zM292 189h51v1h-51zM41 190h58v1h-58zM140 190h23v1h-23zM212 190h39v1h-39zM293 190h51v1h-51zM42 191h57v1h-57zM140 191h23v1h-23zM212 191h39v1h-39zM294 191h51v1h-51zM43 192h56v1h-56zM141 192h21v1h-21zM212 192h39v1h-39zM295 192h51v1h-51zM44 193h55v1h-55zM141 193h21v1h-21zM212 193h39v1h-39zM296 193h51v1h-51zM45 194h54v1h-54zM142 194h19v1h-19zM212 194h39v1h-39zM297 194h51v1h-51zM46 195h53v1h-53zM142 195h19v1h-19zM212 195h39v1h-39zM298 195h51v1h-51zM47 196h52v1h-52zM143 196h17v1h-17zM212 196h39v1h-39zM299 196h51v1h-51zM49 197h50v1h-50zM143 197h17v1h-17zM212 197h39v1h-39zM300 197h51v1h-51zM50 198h49v1h-49zM144 198h15v1h-15zM212 198h39v1h-39zM301 198h51v1h-51zM51 199h48v1h-48zM144 199h15v1h-15zM212 199h39v1h-39zM302 199h50v1h-50zM53 200h46v1h-46zM145 200h13v1h-13zM212 200h39v1h-39zM303 200h51v1h-51zM54 201h45v1h-45zM146 201h12v1h-12zM212 201h39v1h-39zM304 201h50v1h-50zM56 202h43v1h-43zM146 202h11v1h-11zM212 202h39v1h-39zM305 202h50v1h-50zM58 203h41v1h-41zM147 203h10v1h-10zM212 203h39v1h-39zM306 203h50v1h-50zM60 204h39v1h-39zM147 204h9v1h-9zM212 204h39v1h-39zM307 204h50v1h-50zM62 205h37v1h-37zM148 205h8v1h-8zM212 205h39v1h-39zM308 205h50v1h-50zM64 206h35v1h-35zM148 206h7v1h-7zM212 206h39v1h-39zM309 206h50v1h-50zM66 207h33v1h-33zM149 207h6v1h-6zM212 207h39v1h-39zM310 207h50v1h-50zM69 208h30v1h-30zM149 208h6v1h-6zM212 208h39v1h-39zM311 208h50v1h-50zM72 209h27v1h-27zM150 209h4v1h-4zM212 209h39v1h-39zM312 209h50v1h-50zM76 210h23v1h-23zM150 210h3v1h-3zM80 211h19v1h-19zM151 211h2v1h-2zM86 212h13v1h-13zM151 212h2v1h-2z" /></svg>
              <span className="footer-brand-name">The Visual<br />Kaarigar</span>
            </Link>
            <p className="footer-brand-blurb">Photography and cinematography for people, brands and live experiences.</p>
            <p className="footer-brand-blurb">Based in Bengaluru. Available for assignments across locations.</p>
          </div>
          <nav className="footer-col" aria-label="Explore TVK">
            <h2 className="footer-col-title">Work</h2>
            <ul className="footer-link-list">
              {featuredWorkCategories.map(category => <li key={category.slug}><Link href={`/work/${category.slug}`}>{category.label}</Link></li>)}
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Studio information">
            <h2 className="footer-col-title">Studio</h2>
            <ul className="footer-link-list">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/blog">Journal</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/about#faq">FAQs</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div className="footer-col footer-contact">
            <h2 className="footer-col-title">Get in touch</h2>
            <ul className="footer-link-list footer-contact-list">
              <li className="footer-creative">{siteConfig.contact.leadCreative} · Lead Creative</li>
              <li><a href={siteConfig.contact.phoneHref}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m6.6 2 3.1 5.4-2.2 2.2a15 15 0 0 0 6.9 6.9l2.2-2.2 5.4 3.1-.6 3.1a2 2 0 0 1-2 1.5C9.9 21.2 2.8 14.1 2 4.6a2 2 0 0 1 1.5-2L6.6 2Z" /></svg>
                <span>{siteConfig.contact.displayPhone}</span>
              </a></li>
              <li><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer"><InstagramIcon /><span>@{siteConfig.social.instagramHandle}</span></a></li>
              <li><Link href="/book">Prepare a project enquiry</Link></li>
            </ul>
          </div>
          <div className="footer-project">
            <p className="footer-col-title">Your story starts here</p>
            <h2>Something in mind?<br /><em>Let’s make it a story.</em></h2>
            <a className="footer-project-cta" href={siteConfig.contact.phoneHref}>Talk to Kartik
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-signoff">
            <a className="footer-social" href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="TVK on Instagram"><InstagramIcon /></a>
            <p>© {new Date().getFullYear()} The Visual Kaarigar</p>
          </div>
          <nav className="footer-legal" aria-label="Legal and page controls">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </footer>
  );
}
