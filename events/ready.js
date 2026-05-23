export default {

  name: 'ready',

  once: true,

  async execute(client) {

    console.log(

      `✅ 로그인됨: ${client.user.tag}`

    )

  }

}
