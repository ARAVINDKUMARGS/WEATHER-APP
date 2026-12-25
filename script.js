const inputBox=document.querySelector('.input-box'),searchbtn=document.getElementById('searchbtn'),weather_img=document.querySelector('.weather-img'),temperature=document.querySelector('.temp'),description=document.querySelector('.desc'),humidity=document.getElementById('humid'),wind=document.getElementById('windSpeed'),location_not_found=document.querySelector('.loc-not-found'),weather_body=document.querySelector('.main-weather');
const codes={0:['Clear sky','clear.png'],1:['Mainly clear','clear.png'],2:['Partly cloudy','clouds.png'],3:['Overcast','clouds.png'],45:['Fog','mist.png'],48:['Fog','mist.png'],51:['Light drizzle','drizzle.png'],53:['Drizzle','drizzle.png'],55:['Drizzle','drizzle.png'],61:['Light rain','rain.png'],63:['Rain','rain.png'],65:['Heavy rain','rain.png'],71:['Snow','snow.png'],73:['Snow','snow.png'],75:['Heavy snow','snow.png'],80:['Rain showers','rain.png'],81:['Rain showers','rain.png'],82:['Violent rain showers','rain.png'],95:['Thunderstorm','rain.png']};
async function checkWeather(city){
 if(!city.trim())return;
 try{
  const g=await(await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)).json();
  if(!g.results?.length)throw 0;
  const p=g.results[0];
  const w=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`)).json();
  const c=w.current,[desc,img]=codes[c.weather_code]||['Weather','cloud_def.png'];
  location_not_found.style.display='none';weather_body.style.display='flex';
  temperature.innerHTML=`${Math.round(c.temperature_2m)}°C`;
  description.textContent=`${desc} — ${p.name}${p.country?', '+p.country:''}`;
  humidity.textContent=`${c.relative_humidity_2m}%`;
  wind.textContent=`${c.wind_speed_10m} km/h`;
  weather_img.src=img;
 }catch(e){location_not_found.style.display='flex';weather_body.style.display='none';}
}
searchbtn.addEventListener('click',()=>checkWeather(inputBox.value));
inputBox.addEventListener('keydown',e=>{if(e.key==='Enter')checkWeather(inputBox.value)});
inputBox.value='Chennai';checkWeather('Chennai');
