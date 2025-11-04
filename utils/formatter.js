
export const hideMobile = val => {
  if (!uni.$u.test.code(val, 11))
    return ''
  return `${val.substr(0, 3)}****${val.substr(7)}`
}

// 米转换为格式化距离
export const m2distance = m => m < 1000 ? `${m}米` : `${(m / 1000).toFixed(2)}公里`

// 秒转换为格式化时长
export const s2duration = s => {
  if (s < 60) {
    return `${s}秒`
  }
  else if (s < 3600) {
    return `${(s / 60).toFixed(2)}分钟`
  }
  else {
    const h = Math.floor(s / 3600)
    const m = Math.ceil((s % 3600) / 60)
    return m ? `${h}小时${m}分钟` : `${h}小时`
  }
}

export const getDate = s => {
	let ss = s.split(" ")
	return ss[0]
}

export const checkDate = date => {
	let day = new Date()
	let checkDay = new Date(date.replace(/-/g,"/"))
	console.log("比较日期", checkDay)
	if(day > checkDay){
		return true
	}
	
	return false
}

export const getStatus = (sDate, eDate) => {
	let day = new Date()
	let sDay = new Date(sDate.replace(/-/g,"/"))
	let eDay = new Date(eDate.replace(/-/g,"/"))
	console.log("比较日期", sDay, eDay)
	if(day < sDay){
		return "未开始"
	}
	if(day >= sDay && day <= eDay){
		return "进行中"
	}
	return "已结束"
}

export const getNowYear = function(){
	var today = new Date();
	var tYear = today.getFullYear();
	
	return tYear
}

export const formatterDate = date => {
	let times = Date.parse(date)
	var today = new Date(times);
	
	var tYear = today.getFullYear();
	var tMonth = today.getMonth( );
	var tDate = today.getDate( );
	tMonth = doHandleMonth(tMonth + 1);
	tDate = doHandleMonth(tDate)
	
	var hour = today.getHours()
	var minute = today.getMinutes()
	var second = today.getSeconds()
	hour = doHandleMonth(hour)
	minute = doHandleMonth(minute)
	second = doHandleMonth(second)
	return tYear + "-" + tMonth + "-" + tDate +" " + hour + ":" + minute + ":" + second
}

export function doHandleMonth(month){
	let m = month
	if(m.toString().length == 1){
		m = "0" + month
	}
	return m
}

export const getDateTime = date => {
	var today = new Date(date);
	
	var tYear = today.getFullYear();
	var tMonth = today.getMonth( );
	var tDate = today.getDate( );
	tMonth = doHandleMonth(tMonth + 1);
	tDate = doHandleMonth(tDate)
	
	return tYear + "-" + tMonth + "-" + tDate
}

export const getQMonthDate = function(day){
	var today = new Date(day.replace(/-/g, '/'));
	today.setMonth(today.getMonth() - 1)
	
	var tYear = today.getFullYear();
	var tMonth = today.getMonth( );
	var tDate = today.getDate( );
	tMonth = doHandleMonth(tMonth + 1);
	tDate = doHandleMonth(tDate)
	
	return tYear + "-" + tMonth + "-" + tDate
}

export const getAMonthDate = function(day){
	var today = new Date(day.replace(/-/g, '/'));
	today.setMonth(today.getMonth() + 1)
	
	var tYear = today.getFullYear();
	var tMonth = today.getMonth( );
	var tDate = today.getDate( );
	tMonth = doHandleMonth(tMonth + 1);
	tDate = doHandleMonth(tDate)
	
	return tYear + "-" + tMonth + "-" + tDate
}