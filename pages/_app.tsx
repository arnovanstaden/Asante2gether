import "@fontsource/nunito/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/400-italic.css";
import "@fontsource/open-sans/600.css";
import "@fontsource/open-sans/700.css";
import "../assets/icons/style.css";
import "../styles/global.scss";

import { useEffect, useState } from "react";
import type { AppProps } from "next/app";

import Loader from "../Components/Loader";


function MyApp({ Component, pageProps }: AppProps) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(false)
  }, []);


  return (
    <>
      <Component {...pageProps} />
      {loading ? <Loader /> : null}
    </>
  )
}

export default MyApp
