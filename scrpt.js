
var datos;

const consultarAPI = async () => {
    try {
        const respuesta = await fetch('http://localhost:3000/', {
            method: 'GET',
            headers: {
                'api-key': '12345' 
            }
        });

        if (respuesta.ok) {
            datos = await respuesta.json();
            console.log(datos);
            MostrarAlumnos(datos);
            
        } else {
            console.error("Error de autenticación: Contraseña incorrecta");
        }

    } catch (error) {
        console.error("Error de conexión:", error);
    }
};

function MostrarAlumnos(datos){
    var div = document.getElementById("alumnos"); 

    for(let i = 0; i < datos.length; i++){
        if(datos[i].ID !== null){
        var pId = document.createElement("p");
        var pNombre = document.createElement("p");
        var pCarrera = document.createElement("p");
        var pCuatri = document.createElement("p");
        var pMatricula = document.createElement("p");
        var iconEdit = document.createElement("img");
        var iconBorrar = document.createElement("img");

        iconEdit.src = "edit.png";
        iconBorrar.src = "delete.png";

        iconEdit.addEventListener("click", () => editarAlumno(i));
        iconBorrar.addEventListener("click", () => borrarAlumno(i));

        iconEdit.width = 30;
        iconEdit.height = 30;
        iconBorrar.width = 30;
        iconBorrar.height = 30;



        pId.innerHTML = datos[i].ID;
        pNombre.innerHTML = datos[i].nombre;
        pCarrera.innerHTML = datos[i].carrera;
        pCuatri.innerHTML = datos[i].cuatrimestre;
        pMatricula.innerHTML = datos[i].matricula;
        
        div.appendChild(pId);
        div.appendChild(pNombre);
        div.appendChild(pCarrera);
        div.appendChild(pCuatri);
        div.appendChild(pMatricula);
        div.appendChild(iconEdit);
        div.appendChild(iconBorrar);
        }
        else{

        }
    }

}

function editarAlumno(idAlumno){
    
    var iid = document.getElementById("alumno-id");
    var iNombre = document.getElementById("nombre");
    var iCarrera = document.getElementById("carrera");
    var iCuatri = document.getElementById("cuatri");
    var iMatricula = document.getElementById("matricula");

    iid.value = datos[idAlumno].ID;
    iNombre.value = datos[idAlumno].nombre;
    iCarrera.value = datos[idAlumno].carrera;
    iCuatri.value = datos[idAlumno].cuatrimestre;
    iMatricula.value = datos[idAlumno].matricula;


}

function guardarAlumno(){
    var idEnInput = document.getElementById("alumno-id").value;
    var iNombre = document.getElementById("nombre").value;
    var iCarrera = document.getElementById("carrera").value;
    var iCuatri = document.getElementById("cuatri").value;
    var iMatricula = document.getElementById("matricula").value;

    

    if(idEnInput !== ""){
        idEnInput = idEnInput -1;
        datos[idEnInput].nombre = iNombre;
        datos[idEnInput].carrera = iCarrera;
        datos[idEnInput].cuatrimestre = iCuatri;
        datos[idEnInput].matricula = iMatricula;
        limpiarFormulario();
        var div = document.getElementById("alumnos"); 
        div.innerHTML = '';
        MostrarAlumnos(datos);
    }else{
        
        limpiarFormulario();
        const nuevoAlumno = {
            ID: datos.length + 1,
            nombre: iNombre,
            carrera: iCarrera,
            cuatrimestre: iCuatri,
            matricula: iMatricula
        };
        
        datos.push(nuevoAlumno);
        var div = document.getElementById("alumnos"); 
        div.innerHTML = '';
        MostrarAlumnos(datos);
    }

}

function borrarAlumno(idAlumno){
    var respuesta = confirm("Estas seguro de borrar este alumno?");

    if(respuesta == true){
        datos[idAlumno].ID = null;
        console.log(datos);
        var div = document.getElementById("alumnos"); 
        div.innerHTML = '';
        MostrarAlumnos(datos);

    }else{
        


    }



}

const guardarAPI = async () => {
    
    const alumnoParaGuardar = {
        nombre: document.getElementById("nombre").value,
        carrera: document.getElementById("carrera").value,
        cuatrimestre: document.getElementById("cuatri").value,
        matricula: document.getElementById("matricula").value
    };

    
    if (!alumnoParaGuardar.nombre || !alumnoParaGuardar.matricula) {
        alert("Por favor rellena al menos el nombre y la matrícula");
        return;
    }

    try {
        
        const respuesta = await fetch('http://localhost:3000/guardar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-key': '12345' 
            },
            body: JSON.stringify(alumnoParaGuardar) 
        });

        if (respuesta.ok) {
            const resultado = await respuesta.json();
            alert("¡Guardado en Base de Datos con éxito! ID: " + resultado.id);
            var div = document.getElementById("alumnos"); 
            div.innerHTML = '';
            consultarAPI(); 
            limpiarFormulario();
        } else {
            const errorData = await respuesta.json();
            console.error("Error de la API:", errorData);
            alert("Hubo un error al guardar en la nube.");
        }

    } catch (error) {
        console.error("Error de conexión:", error);
        alert("No se pudo conectar con el servidor.");
    }
};

function limpiarFormulario() {
    document.getElementById("alumno-id").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("carrera").value = "";
    document.getElementById("cuatri").value = "";
    document.getElementById("matricula").value = "";
    document.getElementById("form-title").innerText = "Agregar Alumno";
}


