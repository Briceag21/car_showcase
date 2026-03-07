/*export async function fetchCars(){
    const headers={
        'X-RapidAPI-Key': 'f0c628a0demshf17788242bc2b49p1e5c5bjsne32e55a85475',
        'X-RapidAPI-Host': 'cars-by-api-ninjas.p.rapidapi.com'
    }
    const response=await fetch('https://cars-by-api-ninjas.p.rapidapi.com/v1/cars', {
        headers: headers
    });
    const result=await response.json();
    return result;
}*/

import { CarProps, FilterProps } from "@types";

export const calculateCarRent = (city_mpg: number, year: number) => {
  const basePricePerDay = 50; // Base rental price per day in dollars
  const mileageFactor = 0.1; // Additional rate per mile driven
  const ageFactor = 0.05; // Additional rate per year of vehicle age

  // Calculate additional rate based on mileage and age
  const mileageRate = city_mpg * mileageFactor;
  const ageRate = (new Date().getFullYear() - year) * ageFactor;

  // Calculate total rental rate per day
  const rentalRatePerDay = basePricePerDay + mileageRate + ageRate;

  return rentalRatePerDay.toFixed(0);
};

export const updateSearchParams = (type: string, value: string) => {
  // Get the current URL search params
  const searchParams = new URLSearchParams(window.location.search);

  // Set the specified search parameter to the given value
  searchParams.set(type, value);

  // Set the specified search parameter to the given value
  const newPathname = `${window.location.pathname}?${searchParams.toString()}`;

  return newPathname;
};

export const deleteSearchParams = (type: string) => {
  // Set the specified search parameter to the given value
  const newSearchParams = new URLSearchParams(window.location.search);

  // Delete the specified search parameter
  newSearchParams.delete(type.toLocaleLowerCase());

  // Construct the updated URL pathname with the deleted search parameter
  const newPathname = `${window.location.pathname}?${newSearchParams.toString()}`;

  return newPathname;
};

// export async function fetchCars({ manufacturer, year, model, limit, fuel }: { manufacturer: string; year: number; fuel: string; limit: number; model: string; }){
//     const headers={
//         'x-rapidapi-key': 'f0c628a0demshf17788242bc2b49p1e5c5bjsne32e55a85475',
//         'x-rapidapi-host': 'cars-by-api-ninjas.p.rapidapi.com'
//     }
//     const response=await fetch(`https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?make=${manufacturer}&year=${year}&model=${model}&limit=${limit}&fuel_type=${fuel}`, {
//         headers: headers
//     });
//     const result=await response.json();
//     return result;
// }

export async function fetchCars({ manufacturer, year, model }: { manufacturer: string; year: number; model: string; }) {
    // NHTSA использует формат: /GetModelsForMakeYear/make/{make}/modelyear/{year}?format=json
    const url = `https://vpic.nhtsa.dot.gov{manufacturer}/modelyear/${year}?format=json `;

    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // NHTSA возвращает массив в поле Results
        // Мы можем отфильтровать его по конкретной модели, если она указана
        const cars = data.Results || [];
        
        if (model) {
            return cars.filter((car: any) => 
                car.Model_Name.toLowerCase().includes(model.toLowerCase())
            );
        }
        
        return cars;
    } catch (error) {
        console.error("Error fetching from NHTSA:", error);
        return [];
    }
}    



export const generateCarImageUrl = (car: CarProps, angle?: string) => {
  const url = new URL("https://api.pexels.com{encodeURIComponent(query)}&per_page=1");
  const { make, model, year } = car;

  url.searchParams.append('customer', process.env.NEXT_PUBLIC_IMAGIN_API_KEY || '');
  url.searchParams.append('make', make);
  url.searchParams.append('modelFamily', model.split(" ")[0]);
  url.searchParams.append('zoomType', 'fullscreen');
  url.searchParams.append('modelYear', `${year}`);
  // url.searchParams.append('zoomLevel', zoomLevel);
  url.searchParams.append('angle', `${angle}`);

  return `${url}`;
}