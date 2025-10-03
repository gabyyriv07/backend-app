import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

export function show_alerta(mensaje, icono, foco = '') {

    const MySwal = withReactContent(Swal);
    MySwal.fire({
        title: mensaje,
        icon: icono
    }).then(() => {
        if (foco !== '') {
            const input = document.getElementById(foco);
            if (input) input.focus();
        }
    });
}

