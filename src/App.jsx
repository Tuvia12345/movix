
import { useState } from "react";
import "./App.css";

// ======================================
// מאגר הסרטים - 77 סרטים
// ======================================

const movieData = [
  [1, "הווארד הברווז | Howard the Duck", 1986, "הרפתקאות", "הרפתקה קומית המבוססת על דמות מארוול.", ""],
  [2, "בלייד | Blade", 1998, "אקשן", "צייד ערפדים יוצא להילחם בכוחות אפלים.", ""],
  [3, "אקס-מן | X-Men", 2000, "אקשן", "קבוצת מוטנטים מגלה את כוחה ומתמודדת עם העולם.", ""],
  [4, "בלייד 2 | Blade II", 2002, "אקשן", "בלייד חוזר למשימה מסוכנת נוספת.", ""],
  [5, "ספיידרמן | Spider-Man", 2002, "אקשן", "פיטר פארקר מגלה את כוחותיו והופך לספיידרמן.", ""],
  [6, "דרדוויל | Daredevil", 2003, "אקשן", "עורך דין עיוור נלחם בפשע בלילות.", ""],
  [7, "אקס 2 | X2", 2003, "אקשן", "האקס-מן מתמודדים עם איום חדש.", ""],
  [8, "הענק הירוק | Hulk", 2003, "מדע בדיוני", "ברוס באנר מתמודד עם שינוי יוצא דופן.", ""],
  [9, "המעניש | The Punisher", 2004, "אקשן", "פרנק קאסל יוצא למסע נגד הפשע.", ""],
  [10, "ספיידרמן 2 | Spider-Man 2", 2004, "אקשן", "פיטר פארקר מתמודד עם אתגרים חדשים.", ""],
  [11, "בלייד: טריניטי | Blade: Trinity", 2004, "אקשן", "בלייד יוצא להרפתקה נוספת.", ""],
  [12, "אלקטרה | Elektra", 2005, "אקשן", "אלקטרה מקבלת משימה שמשנה את חייה.", ""],
  [13, "ארבעת המופלאים | Fantastic Four", 2005, "מדע בדיוני", "ארבעה אנשים מקבלים כוחות מיוחדים.", ""],
  [14, "אקס-מן: המפלט האחרון | X-Men: The Last Stand", 2006, "אקשן", "המאבק בין המוטנטים מגיע לשיא חדש.", ""],
  [15, "גוסט ריידר | Ghost Rider", 2007, "פנטזיה", "רוכב אופנוע מקבל כוחות על טבעיים.", ""],
  [16, "ספיידרמן 3 | Spider-Man 3", 2007, "אקשן", "פיטר פארקר מתמודד עם אויבים חדשים.", ""],
  [17, "ארבעת המופלאים: עלייתו של הגולש הכסוף | Fantastic Four: Rise of the Silver Surfer", 2007, "מדע בדיוני", "הצוות מתמודד עם איום קוסמי.", ""],
  [18, "איירון מן | Iron Man", 2008, "מדע בדיוני", "טוני סטארק בונה חליפת שריון מתקדמת.", ""],
  [19, "הענק הירוק | The Incredible Hulk", 2008, "מדע בדיוני", "ברוס באנר מנסה לשלוט בכוח שבתוכו.", ""],
  [20, "המעניש: אזור מלחמה | Punisher: War Zone", 2008, "אקשן", "המעניש ממשיך במאבקו בפשע.", ""],
  [21, "אקס-מן המקור: וולברין | X-Men Origins: Wolverine", 2009, "אקשן", "סיפור המקור של וולברין.", ""],
  [22, "איירון מן 2 | Iron Man 2", 2010, "מדע בדיוני", "טוני סטארק מתמודד עם אתגרים חדשים.", ""],
  [23, "תור | Thor", 2011, "פנטזיה", "נסיך אסגרד מגיע לכדור הארץ.", ""],
  [24, "אקס-מן: ההתחלה | X-Men: First Class", 2011, "אקשן", "סיפור תחילת דרכם של פרופסור אקס ומגנטו.", ""],
  [25, "קפטן אמריקה: הנוקם הראשון | Captain America: The First Avenger", 2011, "אקשן", "סטיב רוג'רס הופך לקפטן אמריקה.", ""],
  [26, "גוסט ריידר: רוח הנקמה | Ghost Rider: Spirit of Vengeance", 2012, "פנטזיה", "גוסט ריידר חוזר להרפתקה חדשה.", ""],
  [27, "הנוקמים | The Avengers", 2012, "אקשן", "גיבורי העל מתאחדים כדי להגן על העולם.", ""],
  [28, "ספיידרמן המופלא | The Amazing Spider-Man", 2012, "אקשן", "גרסה חדשה לסיפורו של פיטר פארקר.", ""],
  [29, "איירון מן 3 | Iron Man 3", 2013, "מדע בדיוני", "טוני סטארק מתמודד עם אתגר אישי גדול.", ""],
  [30, "וולברין | The Wolverine", 2013, "אקשן", "וולברין יוצא למסע ביפן.", ""],
  [31, "תור: העולם האפל | Thor: The Dark World", 2013, "פנטזיה", "תור נלחם באיום עתיק.", ""],
  [32, "קפטן אמריקה: חייל החורף | Captain America: The Winter Soldier", 2014, "אקשן", "קפטן אמריקה מגלה סודות מסוכנים.", ""],
  [33, "ספיידרמן המופלא 2 | The Amazing Spider-Man 2", 2014, "אקשן", "פיטר פארקר מתמודד עם אויבים חדשים.", ""],
  [34, "אקס-מן: העתיד שהיה | X-Men: Days of Future Past", 2014, "מדע בדיוני", "האקס-מן מנסים לשנות את העתיד.", ""],
  [35, "שומרי הגלקסיה | Guardians of the Galaxy", 2014, "הרפתקאות", "חבורה יוצאת דופן יוצאת להציל את הגלקסיה.", ""],
  [36, "הנוקמים: עידן אולטרון | Avengers: Age of Ultron", 2015, "אקשן", "הנוקמים מתמודדים עם איום חדש.", "https://thumb.wikimedia.org/wikipedia/en/thumb/f/ff/Avengers_Age_of_Ultron_poster.jpg/250px-Avengers_Age_of_Ultron_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"],
  [37, "אנטמן | Ant-Man", 2015, "מדע בדיוני", "סקוט לאנג מקבל חליפה מיוחדת.", "https://thumb.wikimedia.org/wikipedia/en/thumb/1/12/Ant-Man_%28film%29_poster.jpg/250px-Ant-Man_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"],
  [38, "ארבעת המופלאים | Fantastic Four", 2015, "מדע בדיוני", "גרסה חדשה לסיפורם של ארבעת המופלאים.", "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f4/Fantastic_Four_2015_poster.jpg/250px-Fantastic_Four_2015_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"],
  [39, "דדפול | Deadpool", 2016, "אקשן", "גיבור יוצא דופן יוצא להרפתקה משלו.", "https://m.media-amazon.com/images/M/MV5BNzY3ZWU5NGQtOTViNC00ZWVmLTliNjAtNzViNzlkZWQ4YzQ4XkEyXkFqcGc@._V1_.jpg"],
  [40, "קפטן אמריקה: מלחמת האזרחים | Captain America: Civil War", 2016, "אקשן", "הנוקמים נחלקים לשני מחנות.", "https://thumb.wikimedia.org/wikipedia/en/thumb/5/53/Captain_America_Civil_War_poster.jpg/250px-Captain_America_Civil_War_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"],
  [41, "אקס-מן: אפוקליפסה | X-Men: Apocalypse", 2016, "אקשן", "האקס-מן מתמודדים עם אויב עתיק.", "https://m.media-amazon.com/images/M/MV5BNjVhNWY3NjItNmZjOS00NTU3LWFiZTctNzdjNGM5Y2Y0MDUwXkEyXkFqcGc@._V1_.jpg"],
  [42, "דוקטור סטריינג' | Doctor Strange", 2016, "פנטזיה", "מנתח מגלה עולם של קסמים וממדים.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlA6JgmBfoFNsTnSglT4BQGSX05aWD2JGR1DijQztT_zsTVHTN-2tS3j5b&s=10"],
  [43, "לוגאן | Logan", 2017, "דרמה", "וולברין יוצא למסע מיוחד.", "https://m.media-amazon.com/images/M/MV5BM2JjODdkMGMtNmY2YS00OGM2LThiY2YtZGYyNzE4Nzc2ODA0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"],
  [44, "שומרי הגלקסיה 2 | Guardians of the Galaxy Vol. 2", 2017, "הרפתקאות", "השומרים יוצאים להרפתקה קוסמית נוספת.", "https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"],
  [45, "ספיידרמן: השיבה הביתה | Spider-Man: Homecoming", 2017, "אקשן", "פיטר פארקר מנסה למצוא את מקומו כגיבור.", "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12798844_p_v8_ao.jpg"],
  [46, "תור: ראגנארוק | Thor: Ragnarok", 2017, "פנטזיה", "תור יוצא להרפתקה רחוקה מאסגרד.", "https://m.media-amazon.com/images/M/MV5BMjMyNDkzMzI1OF5BMl5BanBnXkFtZTgwODcxODg5MjI@._V1_FMjpg_UX1000_.jpg"],
  [47, "הפנתר השחור | Black Panther", 2018, "אקשן", "ט'צאלה חוזר לווקאנדה.", "https://lumiere-a.akamaihd.net/v1/images/p_blackpanther_19754_4ac13f07.jpeg?region=0%2C0%2C540%2C810"],
  [48, "הנוקמים: מלחמת האינסוף | Avengers: Infinity War", 2018, "אקשן", "הנוקמים ושומרי הגלקסיה מתמודדים עם תאנוס.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTugFdcHZV48iT269DwhLx5K0QFTDM0kPQ_Irx8kgC1vw&s=10"],
  [49, "דדפול 2 | Deadpool 2", 2018, "אקשן", "דדפול חוזר להרפתקה חדשה.", "https://m.media-amazon.com/images/S/pv-target-images/822ceb6362bdb6bf49a3a2c7adb9812c9202346dda6eaaf7cbae1c4bc8775ff9._UR2000,3000_.png"],
  [50, "אנטמן והצרעה | Ant-Man and the Wasp", 2018, "מדע בדיוני", "אנטמן והצרעה יוצאים למשימה משותפת.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwG6KEgMXP80gF249u26dOdwxHKt6NvIjDaXwAl1F_IPHLAaGPoCBajb_Q&s=10"],
  [51, "ונום | Venom", 2018, "מדע בדיוני", "אדי ברוק פוגש יצור חייזרי מסתורי.", "https://m.media-amazon.com/images/M/MV5BNTYwMDg5MDItNjhmZi00NmVmLThjNWItMmNkMjVkMWRhNzI2XkEyXkFqcGc@._V1_.jpg"],
  [52, "קפטן מארוול | Captain Marvel", 2019, "מדע בדיוני", "קרול דנברס מגלה את כוחותיה.", "https://m.media-amazon.com/images/M/MV5BZDI1NGU2ODAtNzBiNy00MWY5LWIyMGEtZjUxZjUwZmZiNjBlXkEyXkFqcGc@._V1_.jpg"],
  [53, "הנוקמים: סוף המשחק | Avengers: Endgame", 2019, "אקשן", "הנוקמים מתאחדים למשימה האחרונה.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_XB-D8sL9KHIz-5gjeGPcu-Wf-ZJJR-D3xPMNUj_abz79VgWf4s9slVam&s=10"],
  [54, "אקס-מן: הפניקס האפלה | Dark Phoenix", 2019, "מדע בדיוני", "ג'ין גריי מגלה כוח עצום.", "https://m.media-amazon.com/images/I/91trQ6vawhL._AC_UF1000,1000_QL80_.jpg"],
  [55, "ספיידרמן: רחוק מהבית | Spider-Man: Far From Home", 2019, "אקשן", "פיטר פארקר יוצא לטיול באירופה.", "https://m.media-amazon.com/images/M/MV5BMzNhNTE0NWQtN2E1Ny00NjcwLTg1YTctMGY1NmMwODJmY2NmXkEyXkFqcGc@._V1_.jpg"],
  [56, "המוטנטים החדשים | The New Mutants", 2020, "מדע בדיוני", "קבוצה של צעירים מגלה כוחות מיוחדים.", "https://m.media-amazon.com/images/M/MV5BZGVlMjBkYmMtZDhmYS00N2QyLWI2YTgtMDU2N2UwOWYzM2MxXkEyXkFqcGc@._V1_.jpg"],
  [57, "האלמנה השחורה | Black Widow", 2021, "אקשן", "נטשה רומנוף מתמודדת עם עברה.", "https://thumb.wikimedia.org/wikipedia/en/thumb/e/e9/Black_Widow_%282021_film%29_poster.jpg/250px-Black_Widow_%282021_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"],
  [58, "שאנג-צ'י ואגדת עשר הטבעות | Shang-Chi and the Legend of the Ten Rings", 2021, "אקשן", "שאנג-צ'י מגלה את סיפור משפחתו.", "https://cdn.marvel.com/content/1x/shangchi_lob_crd_07.webp"],
  [59, "ונום 2: תן שיהיה קטל | Venom: Let There Be Carnage", 2021, "מדע בדיוני", "ונום מתמודד עם יריב חדש.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuKUbZvAnTdNORk79xsOqwdpCPhjuc39_0B_AV79vJdYIOcsXINDKeD4u1&s=10"],
  [60, "נצחיים | Eternals", 2021, "מדע בדיוני", "גיבורים עתיקים יוצאים להגן על האנושות.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQmMoqhdnSJ6sNlkzM04l-MhrM-aoKC-G8jtteyHiUuQDHZ7ilG2AsP3xj&s=10"],
  [61, "ספיידרמן: אין דרך הביתה | Spider-Man: No Way Home", 2021, "אקשן", "פיטר פארקר מתמודד עם השלכות חשיפת זהותו.", "https://movieland.co.il/cache/w_561,h_814,mode_crop/SPIDERMAN_NO-WAY-HOME_1sh_UPDATE-2022.jpg"],
  [62, "מורביוס | Morbius", 2022, "מדע בדיוני", "דוקטור מורביוס עובר שינוי מסתורי.", "https://m.media-amazon.com/images/M/MV5BMDc4ODE0MzItNTg2YS00NzE0LTkxMmYtM2VmODhlYTBmMzJjXkEyXkFqcGc@._V1_.jpg"],
  [63, "דוקטור סטריינג' בממדי הטירוף | Doctor Strange in the Multiverse of Madness", 2022, "פנטזיה", "דוקטור סטריינג' יוצא למסע בין יקומים.", "https://m.media-amazon.com/images/M/MV5BN2YxZGRjMzYtZjE1ZC00MDI0LThjZmQtZTZmMzVmMmQ2NzBmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"],
  [64, "תור: אהבה ורעם | Thor: Love and Thunder", 2022, "פנטזיה", "תור יוצא להרפתקה קוסמית חדשה.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIFvBU-0mi9BlCoG9FrkSC6QGjwTcgZzkH_I2RVkjb1LlLt5SLa5vQ3z2W&s=10"],
  [65, "הפנתר השחור: ואקאנדה לנצח | Black Panther: Wakanda Forever", 2022, "אקשן", "ואקאנדה מתמודדת עם תקופה חדשה.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9-j_jeIko6gWEAznOlT3EhOVJ_RkDRb7F8XO6jeDQRw&s=10"],
  [66, "אנטמן והצרעה: קוונטומאניה | Ant-Man and the Wasp: Quantumania", 2023, "מדע בדיוני", "המשפחה יוצאת למסע בעולם הקוונטי.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXQvtlBPPSX--qXFgRbK2cA_1XMn6B9QQdnaV5wAD6Aw&s=10"],
  [67, "שומרי הגלקסיה 3 | Guardians of the Galaxy Vol. 3", 2023, "הרפתקאות", "השומרים יוצאים למשימה חשובה במיוחד.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ63BL6c9SPT9qyE_rhosO_kPz7MRbYROw7eoXx90x1GQFcCh65Ht7zQeg&s=10"],
  [68, "המארוולס | The Marvels", 2023, "מדע בדיוני", "שלוש גיבורות משתפות פעולה.", "https://lumiere-a.akamaihd.net/v1/images/56245l11a_goat_philippines_apac_poster_1sht_e357e03a.jpeg"],
  [69, "מאדאם ווב | Madame Web", 2024, "מדע בדיוני", "אישה מגלה יכולות מסתוריות.", "https://m.media-amazon.com/images/M/MV5BODViOTZiOTQtOTc4ZC00ZjUxLWEzMjItY2ExMmNlNDliNjE4XkEyXkFqcGc@._V1_.jpg"],
  [70, "דדפול ווולברין | Deadpool & Wolverine", 2024, "אקשן", "דדפול ווולברין יוצאים להרפתקה משותפת.", "https://lumiere-a.akamaihd.net/v1/images/image_9b066416.jpeg?region=0,0,540,810"],
  [71, "ונום: הריקוד האחרון | Venom: The Last Dance", 2024, "מדע בדיוני", "אדי וונום יוצאים להרפתקה נוספת.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ7QpCR9CXOjL3PVMDuPaAOlaTz28dxFGBpx1xLu6q1ZNMl3WFgsmOGxn0&s=10"],
  [72, "קרייבן הצייד | Kraven the Hunter", 2024, "אקשן", "סיפורו של אחד מאויביו של ספיידרמן.", "https://www.sonypictures.com/sites/default/files/styles/max_860x460/public/title-key-art/kraventhehunter_onesheet_1400x2100_0.jpg?itok=30mXnl5t"],
  [73, "קפטן אמריקה: עולם חדש מופלא | Captain America: Brave New World", 2025, "אקשן", "סם וילסון ממשיך בתפקיד קפטן אמריקה.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzRIJWIZRjmn7D9ZxBO-enwUuC6JL7x648_3WqkakrgQ&s=10"],
  [74, "ת'אנדרבולטס* | Thunderbolts*", 2025, "אקשן", "קבוצה לא שגרתית יוצאת למשימה.", "https://upload.wikimedia.org/wikipedia/en/9/90/Thunderbolts%2A_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"],
  [75, "ארבעת המופלאים: צעדים ראשונים | The Fantastic Four: First Steps", 2025, "מדע בדיוני", "משפחת גיבורי העל מתמודדת עם איום קוסמי.", "https://screenanarchy.com/assets/2025/07/sa_Fantastic%20Four%20Poster_430.jpg"],
  [76, "ספיידרמן: יום חדש | Spider-Man: Brand New Day", 2026, "אקשן", "ספיידרמן יוצא לפרק חדש בהרפתקאותיו.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSddyFHPDw-pmaVzB5aNsZkkKxMukIKL01eN_VglTzRwth2W7XJiAuJlAU&s=10"],
  [77, "הנוקמים: דומסדיי | Avengers: Doomsday", 2026, "אקשן", "הנוקמים מתמודדים עם איום חדש.", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8MeEu9POdUtxHKztgQnLfbX6TumARYrQBCXRmt6RRzzCr3UhmTXaT-hdb&s=10"],
];

// ======================================
// קישורי GOOGLE DRIVE
// מדביקים את הקישור בין המרכאות
// ======================================

const driveLinks = {
  1: "", 2: "", 3: "", 4: "", 5: "", 6: "", 7: "", 8: "", 9: "", 10: "",
  11: "", 12: "", 13: "", 14: "", 15: "", 16: "", 17: "", 18: "", 19: "", 20: "",
  21: "", 22: "", 23: "", 24: "", 25: "", 26: "", 27: "", 28: "", 29: "", 30: "",
  31: "", 32: "", 33: "", 34: "", 35: "", 36: "", 37: "", 38: "", 39: "", 40: "",
  41: "", 42: "", 43: "", 44: "", 45: "", 46: "", 47: "", 48: "", 49: "", 50: "",
  51: "", 52: "", 53: "", 54: "", 55: "", 56: "", 57: "", 58: "", 59: "", 60: "",
  61: "", 62: "", 63: "", 64: "", 65: "", 66: "", 67: "", 68: "", 69: "", 70: "",
  71: "", 72: "", 73: "", 74: "", 75: "", 76: "", 77: "",
};

// ======================================
// המרת קישור Drive לקישור נגן
// ======================================

function getDrivePreviewUrl(url) {
  if (!url) return "";

  if (url.includes("/preview")) {
    return url;
  }

  const fileId =
    url.match(/\/file\/d\/([^/]+)/)?.[1] ||
    url.match(/[?&]id=([^&]+)/)?.[1];

  if (!fileId) return "";

  return `https://drive.google.com/file/d/${fileId}/preview`;
}

// ======================================
// יצירת הסרטים
// ======================================

const movies = movieData.map(
  ([id, title, year, genre, description, image]) => {
    const englishTitle = title.split(" | ").pop();

    return {
      id,
      title,
      englishTitle,
      year,
      genre,
      description,
      image: image || "",
      disneyUrl: `https://www.disneyplus.com/search/${encodeURIComponent(englishTitle)}`,
      driveUrl: driveLinks[id] || "",
    };
  }
);

const categories = [
  "בית",
  "הכול",
  "אקשן",
  "הרפתקאות",
  "מדע בדיוני",
  "פנטזיה",
  "קומדיה",
  "דרמה",
  "מתח",
];

// ======================================
// האפליקציה
// ======================================

function App() {
  const [category, setCategory] = useState("בית");
  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("movix-favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showDrivePlayer, setShowDrivePlayer] = useState(false);

  function openMovie(movie) {
    setSelectedMovie(movie);
    setShowDrivePlayer(false);
  }

  function closeMovie() {
    setSelectedMovie(null);
    setShowDrivePlayer(false);
  }

  function toggleFavorite(id) {
    const updated = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];

    setFavorites(updated);

    localStorage.setItem(
      "movix-favorites",
      JSON.stringify(updated)
    );
  }

  const filteredMovies = movies.filter((movie) => {
    const matchesCategory =
      category === "בית" ||
      category === "הכול" ||
      movie.genre === category;

    const matchesSearch =
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
      movie.englishTitle.toLowerCase().includes(search.toLowerCase());

    const matchesFavorites =
      !showFavorites || favorites.includes(movie.id);

    return matchesCategory && matchesSearch && matchesFavorites;
  });

  const isHome =
    category === "בית" &&
    search === "" &&
    !showFavorites;

  function goHome() {
    setCategory("בית");
    setShowFavorites(false);
    setSearch("");
  }

  function playDrive() {
    if (!selectedMovie?.driveUrl) {
      alert("עדיין לא הוספת קישור Google Drive לסרט הזה.");
      return;
    }

    const previewUrl = getDrivePreviewUrl(selectedMovie.driveUrl);

    if (!previewUrl) {
      alert("קישור הדרייב לא תקין. בדוק שהעתקת קישור שיתוף של קובץ.");
      return;
    }

    setShowDrivePlayer(true);
  }

  return (
    <div className="app" dir="rtl">
      <header className="top-header">
        <div className="logo" onClick={goHome}>
          MOVIX<span>.</span>
        </div>

        <nav className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item && !showFavorites
                  ? "category active"
                  : "category"
              }
              onClick={() => {
                setCategory(item);
                setShowFavorites(false);
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <button
          className={
            showFavorites
              ? "favorites-nav selected"
              : "favorites-nav"
          }
          onClick={() => {
            setShowFavorites(!showFavorites);
            setCategory("הכול");
          }}
        >
          ♥ מועדפים
        </button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-label">
            עולם של סרטים מתחיל כאן
          </div>

          <h1>
            ברוכים הבאים ל־<span>MOVIX</span>
          </h1>

          <p>
            כל הסרטים שאתם אוהבים, במקום אחד.
            <br />
            בחרו סרט, גלו פרטים והתחילו ליהנות.
          </p>

          <div className="hero-buttons">
            <button
              className="main-button"
              onClick={() => {
                setCategory("הכול");
                setShowFavorites(false);
              }}
            >
              ▶ לכל הסרטים
            </button>

            <button
              className="secondary-button"
              onClick={() => {
                setShowFavorites(true);
                setCategory("הכול");
              }}
            >
              ♥ המועדפים שלי
            </button>
          </div>
        </div>

        <div className="hero-shade"></div>
      </section>

      <main className="content">
        <div className="search-area">
          <input
            type="text"
            placeholder="חיפוש סרט בעברית או באנגלית..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <span>⌕</span>
        </div>

        {isHome ? (
          <>
            <div className="section-heading">
              <div>
                <h2>הסרטים שלנו</h2>
                <p>בחרו את הסרט הבא שלכם</p>
              </div>

              <button
                className="see-all"
                onClick={() => setCategory("הכול")}
              >
                לכל הסרטים ←
              </button>
            </div>

            <MovieGrid
              movies={movies.slice(0, 8)}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onSelect={openMovie}
            />

            <div className="section-heading">
              <div>
                <h2>כל הסרטים</h2>
                <p>כל סרטי מארוול במקום אחד</p>
              </div>

              <button
                className="see-all"
                onClick={() => setCategory("הכול")}
              >
                הצג הכול ←
              </button>
            </div>

            <MovieGrid
              movies={movies.slice(8, 16)}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onSelect={openMovie}
            />
          </>
        ) : (
          <>
            <div className="section-heading">
              <div>
                <h2>
                  {showFavorites ? "המועדפים שלי" : category}
                </h2>
                <p>{filteredMovies.length} סרטים נמצאו</p>
              </div>
            </div>

            {filteredMovies.length > 0 ? (
              <MovieGrid
                movies={filteredMovies}
                favorites={favorites}
                onFavorite={toggleFavorite}
                onSelect={openMovie}
              />
            ) : (
              <div className="empty">
                <div>🎬</div>
                <h3>לא מצאנו סרטים</h3>
                <p>נסו לחפש משהו אחר.</p>
              </div>
            )}
          </>
        )}
      </main>

      {selectedMovie && (
        <div
          className="modal-backdrop"
          onClick={closeMovie}
        >
          <div
            className="movie-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={closeMovie}
            >
              ✕
            </button>

            <div className="modal-poster">
              {selectedMovie.image ? (
                <img
                  src={selectedMovie.image}
                  alt={selectedMovie.title}
                />
              ) : (
                <div className="poster-placeholder">
                  <span>🎬</span>
                  {selectedMovie.title}
                </div>
              )}
            </div>

            <div className="modal-info">
              <div className="hero-label">
                MOVIX MOVIE COLLECTION
              </div>

              <h2>{selectedMovie.title}</h2>

              <div className="movie-meta">
                <span>{selectedMovie.year}</span>
                <span>{selectedMovie.genre}</span>
              </div>

              <p>{selectedMovie.description}</p>

              <div className="watch-buttons">
                
<a
  href="https://www.disneyplus.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="watch-disney"
  onClick={() => {
    navigator.clipboard
      .writeText(selectedMovie.englishTitle)
      .catch(() => {});
  }}
>
  ▶ חיפוש הסרט בדיסני
</a>

                <button
                  className="watch-site"
                  onClick={playDrive}
                >
                  ▶ לצפות בדרייב
                </button>
              </div>

              {showDrivePlayer && (
                <div className="drive-player-section">
                  <div className="drive-player-heading">
                    <h3>צפייה בסרט</h3>

                    <button
                      className="close-player"
                      onClick={() => setShowDrivePlayer(false)}
                    >
                      סגור נגן ✕
                    </button>
                  </div>

                  <div className="drive-player">
                    <iframe
                      src={getDrivePreviewUrl(selectedMovie.driveUrl)}
                      title={`נגן הסרט ${selectedMovie.title}`}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  </div>

                  <p className="drive-player-note">
                    אם הסרט לא מופעל, בדוק שהקובץ בדרייב משותף
                    ושיש הרשאת צפייה.
                  </p>
                </div>
              )}

              <button
                className="modal-favorite"
                onClick={() => toggleFavorite(selectedMovie.id)}
              >
                {favorites.includes(selectedMovie.id)
                  ? "♥ הסר מהמועדפים"
                  : "♡ הוסף למועדפים"}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer>
        <div className="logo">
          MOVIX<span>.</span>
        </div>
        <p>עולם של סרטים במקום אחד</p>
      </footer>
    </div>
  );
}

// ======================================
// כרטיסי הסרטים
// ======================================

function MovieGrid({
  movies,
  favorites,
  onFavorite,
  onSelect,
}) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <article className="movie-card" key={movie.id}>
          <button
            className="poster"
            onClick={() => onSelect(movie)}
          >
            {movie.image ? (
              <img
                src={movie.image}
                alt={movie.title}
                loading="lazy"
              />
            ) : (
              <div className="poster-placeholder">
                <span>🎬</span>
                {movie.title}
              </div>
            )}

            <div className="poster-overlay">
              לפרטים נוספים
            </div>
          </button>

          <button
            className="favorite-button"
            onClick={() => onFavorite(movie.id)}
            aria-label="הוסף למועדפים"
          >
            {favorites.includes(movie.id) ? "♥" : "♡"}
          </button>

          <div className="movie-card-info">
            <h3>{movie.title}</h3>
            <p>
              {movie.year} · {movie.genre}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default App;
