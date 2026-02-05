function openModel(modelFor){ //'newFile' 
    document.querySelector('.popup').style.display='flex'
    document.querySelector('.popup >.popup-bg').addEventListener('click',()=>document.querySelector('.popup').style.display='none')
    if(modelFor=='newFile'){
        document.querySelector('.popup h1').innerHTML = 'New file'
        let input = document.createElement('input')
        input.setAttribute('type','text')
        input.setAttribute('placeholder','Filename')
        let saveButton = document.createElement('button')
        saveButton.style = 'background-color: rgb(1, 158, 111);';
        saveButton.innerHTML = 'Save';
        document.querySelector('.popup form').innerHTML = ''
        document.querySelector('.popup form').appendChild(input); 
        document.querySelector('.popup form').appendChild(saveButton); 
        saveButton.addEventListener('click',()=>{
            newItem(config={isDirectory:false,name:input.value});
            document.querySelector('.popup').style.display='none'
        })
    }
    if(modelFor=='newFolder'){
        document.querySelector('.popup h1').innerHTML = 'New Folder'
        let input = document.createElement('input')
        input.setAttribute('type','text')
        input.setAttribute('placeholder','Foldername')
        let saveButton = document.createElement('button')
        saveButton.style = 'background-color: rgb(1, 158, 111);';
        saveButton.innerHTML = 'Save';
        document.querySelector('.popup form').innerHTML = ''
        document.querySelector('.popup form').appendChild(input); 
        document.querySelector('.popup form').appendChild(saveButton); 
        saveButton.addEventListener('click',()=>{
            newItem(config={isDirectory:true,name:input.value});
            document.querySelector('.popup').style.display='none'
        })
    }
    if(modelFor=='rename'){
        if(selected_item.item?.name){

            document.querySelector('.popup h1').innerHTML = 'Rename'
            let input = document.createElement('input')
            input.setAttribute('type','text')
            input.setAttribute('placeholder',(selected_item.item.isDirectory?'Folder':'File')+' name ('+selected_item.item.name+')')
            input.value = selected_item.item.name;
            let saveButton = document.createElement('button')
            saveButton.style = 'background-color: rgb(1, 158, 111);';
            saveButton.innerHTML = 'Save';
            document.querySelector('.popup form').innerHTML = ''
            document.querySelector('.popup form').appendChild(input); 
            document.querySelector('.popup form').appendChild(saveButton); 
            saveButton.addEventListener('click',()=>{
                renameItem(input.value);
                document.querySelector('.popup').style.display='none'
            })
        }else{
            document.querySelector('.popup').style.display='none'
            newToast('error','Please select a File or Folder which you want to rename!',(remove)=>{
                setTimeout(() => {
                    remove()
                }, 6000);
            })
        }
    }
    if(modelFor=='delete'){
        if(selected_item.item?.name){

            document.querySelector('.popup h1').innerHTML = 'Sure to delete?'
            let saveButton = document.createElement('button')
            let cancelButton = document.createElement('button')
            saveButton.style = 'background-color: rgb(1, 158, 111);';
            saveButton.innerHTML = 'Yes';
            cancelButton.innerHTML = 'Cancel';
            document.querySelector('.popup form').innerHTML = ''
            // document.querySelector('.popup form').appendChild(input); 
            document.querySelector('.popup form').appendChild(saveButton); 
            document.querySelector('.popup form').appendChild(cancelButton); 
            saveButton.focus()
            saveButton.addEventListener('click',()=>{
                deleteItem();
                document.querySelector('.popup').style.display='none'
            })
            cancelButton.addEventListener('click',()=>{
                document.querySelector('.popup').style.display='none'
            })
        }else{
            document.querySelector('.popup').style.display='none'
            newToast('error','Please select a File or Folder which you want to delete!',(remove)=>{
                setTimeout(() => {
                    remove()
                }, 6000);
            })
        }
    }
}