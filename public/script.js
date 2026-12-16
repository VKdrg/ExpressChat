fetch('/chats')
    .then(res => res.json)
    .then( chats => {
        chats.forEach(chat => {
            // idk, éventuellement menu de tous les chats par nom+prenom de l'interlocuteur.ice
        });
    })