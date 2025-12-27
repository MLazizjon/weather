import { useEffect, useState } from "react";
import {
  Wrapper, Left, Right, City, Temp, Card,
  Hourly, Hour, AirBox, AirItem, Week, Day
} from "./weather.styles";

const API_KEY = "bcad1befaccf6192a7c86607cafd7bd1";

export default function Weather({ city }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
    )
      .then(res => res.json())
      .then(res => setData(res));
  }, [city]);

  if (!data) return <div style={{ color: "white" }}>Loading...</div>;

  const today = data.list[0];
  const daily = data.list.filter((_, i) => i % 8 === 0);

  return (
    <Wrapper>
      <Left>
        <City>{data.city.name}</City>
        <Temp>{Math.round(today.main.temp)}°</Temp>

        {/* HOURLY */}
        <Card>
          <h4>Today's Forecast</h4>
          <Hourly>
            {data.list.slice(0, 6).map((h, i) => (
              <Hour key={i}>
                <span>{h.dt_txt.slice(11, 16)}</span>
                ☀️
                <b>{Math.round(h.main.temp)}°</b>
              </Hour>
            ))}
          </Hourly>
        </Card>

        {/* AIR */}
        <Card>
          <h4>Air Conditions</h4>
          <AirBox>
            <AirItem>
              🌡 Real Feel
              <b>{Math.round(today.main.feels_like)}°</b>
            </AirItem>

            <AirItem>
              💨 Wind
              <b>{today.wind.speed} km/h</b>
            </AirItem>

            <AirItem>
              ☔ Chance of rain
              <b>{today.pop * 100 || 0}%</b>
            </AirItem>

            <AirItem>
              ☀️ Humidity
              <b>{today.main.humidity}%</b>
            </AirItem>
          </AirBox>
        </Card>
      </Left>

      {/* 7 DAY */}
      <Right>
        <Card>
          <h4>5-Day Forecast</h4>
          <Week>
            {daily.slice(0, 7).map((d, i) => (
              <Day key={i}>
                <span>
                  {new Date(d.dt * 1000).toLocaleDateString("en-US", {
                    weekday: "short",
                  })}
                </span>
                <span>☀️</span>
                <span>
                  {Math.round(d.main.temp_max)} / {Math.round(d.main.temp_min)}
                </span>
              </Day>
            ))}
          </Week>
        </Card>
      </Right>
    </Wrapper>
  );
}
