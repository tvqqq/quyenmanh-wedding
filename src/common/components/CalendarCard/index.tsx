import { useState } from 'react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { DateFormatter, DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';

import * as CS from 'src/common/components/Styles';
import * as S from './Styles';
import { color } from 'src/common/utils/styles';

function CalendarCard() {
  const today = new Date();
  const weddingDate = new Date(Date.UTC(2025, 9, 19)); // 19th October 2025
  const [showModal, setShowModal] = useState(false);
  console.log(`Wedding Date: ${weddingDate}`);

  const eventTitle = 'Lễ Thành Hôn của Quyền & Mạnh';
  const eventLocation = 'The Adora Center, 431 Hoàng Văn Thụ Tân Bình';
  const startTime = new Date(Date.UTC(2025, 9, 19, 11, 0));
  const endTime = new Date(Date.UTC(2025, 9, 19, 14, 0));

  const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    eventTitle,
  )}&dates=${format(startTime, "yyyyMMdd'T'HHmmss'Z'")}/${format(
    endTime,
    "yyyyMMdd'T'HHmmss'Z'",
  )}&location=${encodeURIComponent(eventLocation)}&ctz=Asia/Ho_Chi_Minh`;

  const icsEvent = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${format(
    startTime,
    "yyyyMMdd'T'HHmmss'Z'",
  )}\nDTEND:${format(
    endTime,
    "yyyyMMdd'T'HHmmss'Z'",
  )}\nSUMMARY:${eventTitle}\nLOCATION:${eventLocation}\nEND:VEVENT\nEND:VCALENDAR`;
  const icsHref = `data:text/calendar;charset=utf8,${encodeURIComponent(
    icsEvent,
  )}`;

  const seasonEmoji: Record<string, string> = {
    winter: '⛄️',
    spring: '🌸',
    summer: '🌻',
    autumn: '🍂',
  };

  const getSeason = (month: Date): string => {
    const monthNumber = month.getMonth();
    if (monthNumber >= 11 && monthNumber < 2) return 'winter';
    if (monthNumber >= 2 && monthNumber < 5) return 'spring';
    if (monthNumber >= 5 && monthNumber < 8) return 'summer';
    else return 'autumn';
  };

  const formatCaption: DateFormatter = (date, options) => {
    const season = getSeason(date);
    return (
      <>
        <span role="img" aria-label={season}>
          {seasonEmoji[season]}
          &nbsp; &nbsp;
        </span>
        <S.CalendarTitle>
          {format(date, 'YYY MMMM', { locale: vi })}
        </S.CalendarTitle>
      </>
    );
  };

  const oneDay = 24 * 60 * 60 * 1000;
  console.log(`Wedding Date: ${weddingDate}`);
  console.log(`Today: ${today}`);
  const diffDays = Math.round(
    (weddingDate.getTime() - today.getTime()) / oneDay,
  );
  const absDiffDays = Math.abs(diffDays);
  const commentLeftDays = diffDays > 0 ? 'đếm ngược' : 'đã qua';

  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      <CS.CommonTitle>Calendar</CS.CommonTitle>
      <CS.CommonBody>
        {/* <CS.CommonTextContainer>
          <CS.CommonSubTitleLong>
            <a>Quyền ❤ Mạnh</a>
            {"'s Wedding Day"}
            <br />
            Ngày 19 tháng 10 năm 2025
          </CS.CommonSubTitleLong>
        </CS.CommonTextContainer> */}
        <S.EventChip>
          <S.Row>
            <S.Col>Tháng 10</S.Col>
            <S.Day>19</S.Day>
            <S.Col>Năm 2025</S.Col>
          </S.Row>
          <S.Lunar>(Nhằm Ngày 28 Tháng 08 Năm Ất Tỵ)</S.Lunar>
        </S.EventChip>
        <S.CalendarContainer>
          <S.CalendarBody>
            <DayPicker
              mode="single"
              defaultMonth={weddingDate}
              modifiers={{ booked: weddingDate }}
              modifiersStyles={{
                booked: {
                  border: '2px solid',
                  color: color.wine,
                  fontSize: '1.3rem',
                },
              }}
              disableNavigation
              showOutsideDays
              locale={vi}
              styles={{
                caption: { color: color.wine },
                tfoot: { textAlign: 'center' },
              }}
              formatters={{ formatCaption }}
            />
          </S.CalendarBody>
        </S.CalendarContainer>
        <S.CalendarButtonList>
          <S.AddToCalendarButton onClick={() => setShowModal(true)}>
            Add to Calendar
          </S.AddToCalendarButton>
        </S.CalendarButtonList>
        {showModal && (
          <S.ModalOverlay onClick={() => setShowModal(false)}>
            <S.ModalContent onClick={(e) => e.stopPropagation()}>
              <S.CalendarLink
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Calendar
              </S.CalendarLink>
              <S.CalendarLink href={icsHref}>Apple Calendar</S.CalendarLink>
            </S.ModalContent>
          </S.ModalOverlay>
        )}
      </CS.CommonBody>
      <CS.CommonMargin margin="30px" />
    </CS.CommonContainer>
  );
}

export default CalendarCard;
