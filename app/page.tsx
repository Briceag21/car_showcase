"use client";

import { fetchCars } from "@utils";
import { HomeProps } from "@types";
import { fuels, manufacturers, yearsOfProduction } from "@constants";
import { CarCard } from "@components";
import {  ShowMore  } from "@components";
import { SearchBar  } from "@components";
import {   CustomFilter } from "@components";
import   {Hero } from "@components";
import { useEffect }from "react";
  import { useState } from "react";
//import {tz} from "http";

// export default async function Home({ searchParams }: HomeProps) {
//   const allCars = await fetchCars({
//     manufacturer: searchParams.manufacturer || "",
//     year: searchParams.year || 2022,
//     fuel: searchParams.fuel || "",
//     limit: searchParams.limit || 10,
//     model: searchParams.model || "",
//   });

export default function Home({ searchParams }: HomeProps) {
  const [allCars, setAllCars] = useState([]);
  const [loading, setLoading] = useState(false);
  //search
  const [manufacturer, setManufacturer] = useState("");
  const [model, setModel] = useState("");
  const [fuel, setFuel] = useState("");
  const [year, setYear] = useState(2022);
  const [limit, setLimit] = useState(10);
  const getCars = async () => {
 // useEffect (() => {export default async function Home({ searchParams }: HomeProps) {
  const getCars = async () => {
 setLoading(true);
    try {
 const result = await fetchCars({
    manufacturer:manufacturer || '',
    year: year || 2022,
    fuel: fuel || '',
    limit: limit || 10,
    model: model || '',
  });
  setAllCars(result);}
 catch(error){  console.log(error);}
  finally{setLoading(false);}}



  useEffect (() => {
   console.log(fuel, year, limit, model, manufacturer);
    getCars();
  }, [manufacturer, model, fuel, year, limit] )

  const isDataEmpty = !Array.isArray(allCars) || allCars.length < 1 || !allCars;
// try { const result =await fetchCars({manufacturer:manufacturer||'', year:year ||2022,fuel:fuel||'',limit:limit||10,model:model||''});
// setAllCars(result);} catch(error){  console.log(error)};
// finally{setLoading(false)};
  

//const isDataEmpty = !Array.isArray(allCars) || allCars.length < 1 || !allCars;

  return (
    <main className='overflow-hidden'>
      <Hero />

      <div className='mt-12 padding-x padding-y max-width' id='discover'>
        <div className='home__text-container'>
          <h1 className='text-4xl font-extrabold'>Car Catalogue</h1>
          <p>Explore out cars you might like</p>
        </div>

        <div className='home__filters'>
          <SearchBar />

          <div className='home__filter-container'>
            <CustomFilter title='fuel' options={fuels} />
            <CustomFilter title='year' options={yearsOfProduction} />
          </div>
        </div>

        {!isDataEmpty ? (
          <section>
            <div className='home__cars-wrapper'>
              {allCars?.map((car) => (
                <CarCard car={car} />
              ))}
            </div>

            <ShowMore
              pageNumber={(limit || 10) / 10}
              isNext={(limit || 10) > allCars.length}
            />
          </section>
        ) : (
          <div className='home__error-container'>
            <h2 className='text-black text-xl font-bold'>Oops, no results</h2>
            <p>{allCars}</p>
          </div>
        )}
      </div>
    </main>
  );
}}

// function useState(arg0: never[]): [any, any] {
//   throw new Error("Function not implemented.");
// }
