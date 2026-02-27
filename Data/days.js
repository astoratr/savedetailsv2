export default function getDay(request){
  const day = new Date();
  const hour = day.getHours()
  const minute = day.getMinutes()
  const year = day.getFullYear();
  const month = day.getMonth();
  const date = day.getDate();
  
  const minuteCal = minute >= 10 ? `${minute}` : `0${minute}`;
  const monthCal = (month + 1) >= 10 ? `${month + 1}` : `0${month + 1}`;
  const hourCal = (hour) >= 10 ? `${hour}` : `0${hour}`
  
  const timeRequest = `${hourCal}:${minuteCal}`;
  const dateRequest = `${year}-${monthCal}-${date}`;
  
  if(request === 'presentTime'){
    return timeRequest;
  }else if(request === 'presentDate'){
    return dateRequest;
  }
}