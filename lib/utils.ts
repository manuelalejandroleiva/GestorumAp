export function getTime() {
    const currentDate = new Date();

    // Obtener horas y minutos
    let hours = currentDate.getHours();
    let minutes = currentDate.getMinutes();

    // Determinar si es AM o PM
    const ampm = hours >= 12 ? 'PM' : 'AM';

    // Convertir las horas al formato de 12 horas
    hours = hours % 12;
    hours = hours ? hours : 12; // Si es 0, cambiar a 12 (medianoche)

    // Formatear los minutos para tener siempre dos dígitos
    //@ts-ignore
    minutes = minutes < 10 ? '0' + minutes.toString(): minutes.toString();

    // Construir la cadena de tiempo en formato deseado
    const time = `${hours}:${minutes} ${ampm}`;

    // Mostrar el resultado
    return time
}
