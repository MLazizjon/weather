// // import styled from "styled-components";

// // export const SamarqandSection=styled.div`
// //   margin: 270px 300px; /* sidebar bor holat */
// //   padding: 40px;
// //   min-height: 100vh;
// //   transition: all 0.3s ease;
// //   display: flex;
// //   justify-content: center;
// //   align-items: center;
// //   z-index: 9999;
// // `
// // export const Wrapper =styled.div`

// // `











// // Samarqand.styles.js
// import styled from 'styled-components';

// export const Container = styled.div`
//   margin-left: 270px;
//   padding: 100px 20px 40px;
//   min-height: 100vh;
//   background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
// `;

// export const WeatherCard = styled.div`
//   max-width: 800px;
//   margin: 0 auto;
//   background: rgba(255, 255, 255, 0.95);
//   border-radius: 24px;
//   padding: 40px;
//   box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
// `;

// export const CurrentWeather = styled.div`
//   text-align: center;
//   margin-bottom: 40px;
  
//   h1 {
//     font-size: 2.5rem;
//     color: #1e293b;
//     margin-bottom: 10px;
//   }
  
//   p {
//     color: #64748b;
//     margin-bottom: 30px;
//   }
// `;

// export const WeatherIcon = styled.img`
//   width: 120px;
//   height: 120px;
//   margin: 20px 0;
// `;

// export const Temperature = styled.div`
//   font-size: 4rem;
//   font-weight: 700;
//   color: #2563eb;
//   margin: 20px 0;
// `;

// export const Description = styled.div`
//   font-size: 1.5rem;
//   color: #475569;
//   text-transform: capitalize;
//   margin-bottom: 30px;
// `;

// export const Details = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//   gap: 20px;
//   margin-top: 30px;
// `;

// export const DetailItem = styled.div`
//   background: #f1f5f9;
//   padding: 20px;
//   border-radius: 12px;
//   display: flex;
//   align-items: center;
//   gap: 15px;
  
//   i {
//     font-size: 1.5rem;
//     color: #2563eb;
//   }
  
//   span {
//     font-size: 1rem;
//     color: #334155;
//   }
// `;

// export const Forecast = styled.div`
//   margin-top: 40px;
//   padding-top: 40px;
//   border-top: 2px solid #e2e8f0;
  
//   h2 {
//     font-size: 1.8rem;
//     color: #1e293b;
//     margin-bottom: 20px;
//   }
// `;

// export const ForecastItem = styled.div`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   padding: 15px;
//   background: #f8fafc;
//   border-radius: 12px;
//   transition: all 0.3s ease;
  
//   &:hover {
//     background: #e2e8f0;
//     transform: translateY(-5px);
//   }
// `;

// export const ForecastDay = styled.div`
//   font-weight: 600;
//   color: #475569;
//   margin-bottom: 10px;
// `;

// export const ForecastTemp = styled.div`
//   font-weight: 600;
//   color: #2563eb;
//   margin-top: 10px;
// `;

// export const Loading = styled.div`
//   text-align: center;
//   font-size: 1.5rem;
//   color: #64748b;
//   padding: 100px;
// `;

// export const ErrorMessage = styled.div`
//   text-align: center;
//   font-size: 1.5rem;
//   color: #dc2626;
//   padding: 100px;
//   background: rgba(220, 38, 38, 0.1);
//   border-radius: 12px;
//   margin: 20px;
// `;

















// src/pages/samarqand/Samarqand.styles.js
import styled from 'styled-components';

export const Container = styled.div`
  margin-left: 270px;
  padding: 100px 20px 40px;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`;

export const WeatherCard = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
`;

export const CurrentWeather = styled.div`
  text-align: center;
  margin-bottom: 40px;
  
  h1 {
    font-size: 2.5rem;
    color: #1e293b;
    margin-bottom: 10px;
  }
  
  p {
    color: #64748b;
    margin-bottom: 30px;
  }
`;

export const WeatherIcon = styled.img`
  width: 120px;
  height: 120px;
  margin: 20px 0;
`;

export const Temperature = styled.div`
  font-size: 4rem;
  font-weight: 700;
  color: #2563eb;
  margin: 20px 0;
`;

export const Description = styled.div`
  font-size: 1.5rem;
  color: #475569;
  text-transform: capitalize;
  margin-bottom: 30px;
`;

export const Details = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 30px;
`;

export const DetailItem = styled.div`
  background: #f1f5f9;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 15px;
  
  i {
    font-size: 1.5rem;
    color: #2563eb;
  }
  
  span {
    font-size: 1rem;
    color: #334155;
  }
`;

export const Forecast = styled.div`
  margin-top: 40px;
  padding-top: 40px;
  border-top: 2px solid #e2e8f0;
  
  h2 {
    font-size: 1.8rem;
    color: #1e293b;
    margin-bottom: 20px;
  }
`;

export const ForecastItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px;
  background: #f8fafc;
  border-radius: 12px;
  transition: all 0.3s ease;
  
  &:hover {
    background: #e2e8f0;
    transform: translateY(-5px);
  }
`;

export const ForecastDay = styled.div`
  font-weight: 600;
  color: #475569;
  margin-bottom: 10px;
`;

export const ForecastTemp = styled.div`
  font-weight: 600;
  color: #2563eb;
  margin-top: 10px;
`;

export const Loading = styled.div`
  text-align: center;
  font-size: 1.5rem;
  color: #64748b;
  padding: 100px;
`;

export const ErrorMessage = styled.div`
  text-align: center;
  font-size: 1.5rem;
  color: #dc2626;
  padding: 100px;
  background: rgba(220, 38, 38, 0.1);
  border-radius: 12px;
  margin: 20px;
`;