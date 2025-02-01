import React from "react";
import styles from "./about-us.module.css";
import Image from "next/image";
import collarsBioImg from "../../../public/assets/collars_bio.jpg";
import testerDogImg from "../../../public/assets/main_tester_dog.jpeg";
import collarLeashImg from "../../../public/assets/collar_leash.jpg";

const AboutUs = () => {
  return (
    <div className={styles.Wrapper}>
      <div className={styles.Story} style={{ paddingTop: "50px" }}>
        <h1 className={styles.H1}>Povestea noastră</h1>
        <p className={styles.Paragraph}>
          Povestea noastră a început cu o dragoste profundă pentru câini și o
          dorință de a le face viața (și plimbările) mai stilate. Ce a început
          ca un simplu hobby în iunie 2023 – cu multe schițe și încercări eșuate
          – s-a transformat rapid într-o mică afacere locală. Am vrut să creăm
          accesorii care să fie nu doar durabile și ușor de întreținut, dar și
          atât de versatile, încât să fie la fel de atrăgătoare pentru câini,
          cât și pentru ochiul critic al stăpânilor lor.
        </p>
        <Image
          sizes="22vw"
          style={{
            width: "100%",
            height: "auto",
          }}
          className={styles.RadiusImg}
          src={collarsBioImg}
          alt="collars"
        />
      </div>
      <div className={styles.Story} style={{ paddingTop: "50px" }}>
        <Image
          className={styles.RadiusImg}
          src={testerDogImg}
          alt="dogTester"
          sizes="23vw"
          style={{
            width: "100%",
            height: "auto",
          }}
        />
        <h1 className={styles.H1}>Controlul calității.</h1>
        <p className={styles.Paragraph}>
          Freya nu este doar inspirația din spatele pasiunii noastre, ci și
          Directorul de Control al Calității. Cu o atenție deosebită la detalii
          (și un nas extrem de fin), Freya se asigură că fiecare lesă și zgardă
          creată de noi îndeplinește cele mai înalte standarde, atât
          funcționale, cât și estetice. Dacă trec de Freya, știți că sunt
          testate și aprobate cu entuziasm canin!
        </p>
      </div>
      <div
        className={styles.Story}
        style={{ paddingTop: "50px", paddingBottom: "50px" }}
      >
        <h1 className={styles.H1}>Despre materiale</h1>
        <p className={styles.Paragraph}>
          <br />
          <b>BioThane</b>: Utilizat pentru <i>lese</i> și <i>zgărzi</i>, acest
          material se remarcă prin durabilitate extremă, întreținere ușoară și
          un aspect modern, oferind o gamă variată de culori.
          <br />
          <b>Sfoară pentru lese</b>: Un material ușor și rezistent, proiectat
          special pentru a transforma fiecare plimbare într-o experiență plăcută
          și distinctă.
          <br />
          <b>Paracord</b>: Utilizat pentru zgărzile împletite manual, adaugă un
          plus de stil și eleganță prietenului tău patruped.
        </p>
        <Image
          className={styles.RadiusImg}
          src={collarLeashImg}
          alt="collars"
          sizes="40vw"
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </div>
    </div>
  );
};

export default AboutUs;
