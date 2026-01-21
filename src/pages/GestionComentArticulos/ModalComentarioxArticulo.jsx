import React, { useEffect } from 'react'
import { Modal } from 'react-bootstrap'
import { useForm } from '../../hook/useForm'
import { InputTextArea, InputText, InputSelect, InputButton } from '../../components/Forms/UseText'
import { useTerminoStore } from '../../hook/useTerminoStore'
import { useArticuloStore } from './hook/useArticuloStore'
const customComentario = {
  id_estado_requisito: 0,
  comentario: '',
  id_user: 0
}
export const ModalComentarioxArticulo = ({id, show, onHide, id_zona}) => {

  const { putComentario, obtenerComentarioxIdArticulo, dataArticulo } = useArticuloStore()
  useEffect(() => {
    obtenerComentarioxIdArticulo(id)
  }, [id])

  
  const { formState, id_estado_requisito, comentario, onResetForm,  onInputChange } = useForm(id===0?customComentario:dataArticulo)
  const { dataGeneral:dataEstadosRequisitos, obtenerParametroPorEntidadyGrupo:obtenerEstadoRequisito } = useTerminoStore()
  useEffect(() => {
    if(show){
      obtenerEstadoRequisito('estado-requisito', 'articulos')
    }
  }, [show])
  const onSubmitComentarioArticulo = ()=>{
    putComentario(formState, id, id_zona)
    onResetForm()
    onHide()
  }
  const cancelarComentarioArt = ()=>{
    onResetForm()
    onHide()
  }
  return (
    <Modal show={show} onHide={onHide}>
        <Modal.Header closeButton>
            <Modal.Title>
                {id}
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <form>
              <div className='mb-2'>
                <InputTextArea label={'Comentario'} nameInput={'comentario'} onChange={onInputChange} value={comentario} required/>
              </div>
              <div className='mb-2'>
                <InputSelect label={'Que se debe de hacer'} options={dataEstadosRequisitos} onChange={onInputChange} nameInput={'id_estado_requisito'} value={id_estado_requisito} required/>
              </div>
              <div>
                <InputButton label={'Guardar'} onClick={()=>onSubmitComentarioArticulo()}/>
                <InputButton label={'Salir'} variant={'link'} onClick={cancelarComentarioArt}/>
              </div>
            </form>
        </Modal.Body>
    </Modal>
  )
}
