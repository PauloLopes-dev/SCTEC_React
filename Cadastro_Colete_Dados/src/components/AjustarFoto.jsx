
import { useState } from 'react';
import Cropper from 'react-easy-crop';
import './AjustarFoto.css';

// Gera a imagem mantendo o zoom e o posicionamento escolhidos

function gerarImagemComZoom(imagem, crop, zoom) {
    return new Promise((resolve, reject) => {
        const img = new Image();

        img.onload = () => {
            const tamanho = 300;

            const canvas = document.createElement('canvas');
            const contexto = canvas.getContext('2d');

            canvas.width = tamanho;
            canvas.height = tamanho;

            // Fundo branco
            contexto.fillStyle = '#ffffff';
            contexto.fillRect(0, 0, tamanho, tamanho);

            // Máscara circular
            contexto.save();
            contexto.beginPath();
            contexto.arc(
                tamanho / 2,
                tamanho / 2,
                tamanho / 2,
                0,
                Math.PI * 2
            );
            contexto.clip();

            // Calcula escala e dimensões da imagem
            const escalaBase = Math.max(
                tamanho / img.width,
                tamanho / img.height
            );

            const largura = img.width * escalaBase * zoom;
            const altura = img.height * escalaBase * zoom;

            // Posicionamento da imagem
            const x = (tamanho - largura) / 2 + crop.x;
            const y = (tamanho - altura) / 2 + crop.y;

            // Desenha a fotografia
            contexto.drawImage(
                img,
                x,
                y,
                largura,
                altura
            );

            contexto.restore();

            resolve(canvas.toDataURL('image/png'));
        };

        img.onerror = reject;
        img.src = imagem;
    });
}


function AjustarFoto({ imagem, onAtualizar, onCancelar }) {

    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);

    async function aplicarRecorte() {
        if (!imagem) return;

        try {
            const imagemFinal = await gerarImagemComZoom(
                imagem,
                crop,
                zoom
            );

            onAtualizar(imagemFinal);

        } catch (erro) {
            console.error('Erro ao gerar imagem:', erro);
        }
    }

    return (
        <div className="editor-foto">

            <h2>Ajustar foto de perfil</h2>

            <div className="crop-container">

                <Cropper
                    image={imagem}
                    crop={crop}
                    zoom={zoom}
                    minZoom={0.3}
                    maxZoom={3}
                    aspect={1}
                    cropShape="round"
                    showGrid={false}
                    objectFit="cover"
                    onCropChange={setCrop}
                    onZoomChange={setZoom}
                />

            </div>

            <label>
                Zoom: {zoom.toFixed(1)}x
            </label>

            <input
                type="range"
                min={0.3}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
            />

            <div className="editor-botoes">

                <button
                    type="button"
                    onClick={aplicarRecorte}
                >
                    Atualizar ajuste
                </button>

                <button
                    type="button"
                    onClick={onCancelar}
                >
                    Cancelar
                </button>

            </div>

        </div>
    );
}

export default AjustarFoto;

