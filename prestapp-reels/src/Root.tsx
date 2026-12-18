import "./index.css";
import { Composition, Folder, Still } from "remotion";
import { datosRendimientos } from "./datos/rendimientos";
import { VideoRendimientos } from "./Video";
import { datosQR } from "./tutoriales/qr/datos";
import { VideoQR } from "./tutoriales/qr/VideoQR";
import { datosTransferencias } from "./tutoriales/transferencias/datos";
import { VideoTransferencias } from "./tutoriales/transferencias/VideoTransferencias";
import { datosRecargas } from "./tutoriales/recargas/datos";
import { VideoRecargas } from "./tutoriales/recargas/VideoRecargas";
import { datosServicios } from "./tutoriales/servicios/datos";
import { VideoServicios } from "./tutoriales/servicios/VideoServicios";
import { datosBiometria } from "./tutoriales/biometria/datos";
import { VideoBiometria } from "./tutoriales/biometria/VideoBiometria";
import { datosLink } from "./piezas/link/datos";
import { duracionLink, LinkPrestapp } from "./piezas/link/LinkPrestapp";
import { datosContador } from "./piezas/contador/datos";
import { Contador, duracionContador } from "./piezas/contador/Contador";
import { DURACION_TIKTOK, PortadaTikTokQueEs, STILLS_TIKTOK, TikTokQueEsPrestapp } from "./tiktok/QueEsPrestapp";
import { ALTO_PORTADA, ANCHO_PORTADA, CapturaPantalla, NOMBRES_CAPTURAS, NOMBRES_PORTADAS, PortadaCelular } from "./piezas/portadas/Portadas";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PrestappRendimientos"
        component={VideoRendimientos}
        durationInFrames={1800}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={datosRendimientos}
      />
      <Folder name="Tutoriales">
        <Composition
          id="PrestappQR"
          component={VideoQR}
          durationInFrames={1800}
          fps={60}
          width={1080}
          height={1920}
          defaultProps={datosQR}
        />
        <Composition
          id="PrestappTransferencias"
          component={VideoTransferencias}
          durationInFrames={1800}
          fps={60}
          width={1080}
          height={1920}
          defaultProps={datosTransferencias}
        />
        <Composition
          id="PrestappRecargas"
          component={VideoRecargas}
          durationInFrames={1800}
          fps={60}
          width={1080}
          height={1920}
          defaultProps={datosRecargas}
        />
        <Composition
          id="PrestappServicios"
          component={VideoServicios}
          durationInFrames={1800}
          fps={60}
          width={1080}
          height={1920}
          defaultProps={datosServicios}
        />
        <Composition
          id="PrestappBiometria"
          component={VideoBiometria}
          durationInFrames={1800}
          fps={60}
          width={1080}
          height={1920}
          defaultProps={datosBiometria}
        />
      </Folder>
      <Folder name="Piezas">
        {/* Sin fondo (transparente) */}
        <Composition
          id="LinkPrestapp"
          component={LinkPrestapp}
          durationInFrames={300}
          fps={60}
          width={1080}
          height={320}
          defaultProps={datosLink}
          calculateMetadata={({ props }) => ({ durationInFrames: duracionLink(props) })}
        />
        {/* Con fondo verde liso, para sacarlo con croma en editores que no leen transparencia */}
        <Composition
          id="LinkPrestappCroma"
          component={LinkPrestapp}
          durationInFrames={300}
          fps={60}
          width={1080}
          height={320}
          defaultProps={{ ...datosLink, fondo: "#00FF00", sombra: false }}
          calculateMetadata={({ props }) => ({ durationInFrames: duracionLink(props) })}
        />
        {/* Contador de $ sin fondo */}
        <Composition
          id="Contador"
          component={Contador}
          durationInFrames={320}
          fps={60}
          width={1080}
          height={400}
          defaultProps={datosContador}
          calculateMetadata={({ props }) => ({ durationInFrames: duracionContador(props) })}
        />
        {/* Con fondo fucsia (no verde, porque el $ es verde) para sacarlo con croma */}
        <Composition
          id="ContadorCroma"
          component={Contador}
          durationInFrames={320}
          fps={60}
          width={1080}
          height={400}
          defaultProps={{ ...datosContador, fondo: "#FF00FF", sombra: false }}
          calculateMetadata={({ props }) => ({ durationInFrames: duracionContador(props) })}
        />
      </Folder>
      <Folder name="Portadas">
        {NOMBRES_PORTADAS.map((video) => (
          <Still
            key={video}
            id={`Portada-${video}`}
            component={PortadaCelular}
            width={ANCHO_PORTADA}
            height={ALTO_PORTADA}
            defaultProps={{ video }}
          />
        ))}
        {NOMBRES_CAPTURAS.map((pantalla) => (
          <Still
            key={pantalla}
            id={`Captura-${pantalla}`}
            component={CapturaPantalla}
            width={736}
            height={1600}
            defaultProps={{ pantalla }}
          />
        ))}
      </Folder>
      <Folder name="TikTok">
        <Composition
          id="TikTokQueEsPrestapp"
          component={TikTokQueEsPrestapp}
          durationInFrames={DURACION_TIKTOK}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ stills: STILLS_TIKTOK }}
        />
        <Still id="PortadaTikTokQueEsPrestapp" component={PortadaTikTokQueEs} width={1080} height={1920} />
      </Folder>
    </>
  );
};
