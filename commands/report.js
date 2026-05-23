// =========================
// 🔹 fs 사용
// =========================
import fs from 'fs'

// =========================
// 🔹 discord.js 가져오기
// =========================
import {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  StringSelectMenuBuilder
} from 'discord.js'

// =========================
// 🔹 report 명령어
// =========================
export default {

  // =========================
  // 🔹 슬래시 커맨드 정보
  // =========================
  data:
    new SlashCommandBuilder()

      .setName('report')

      .setDescription(
        '관리자와 문의를 시작합니다'
      ),

  // =========================
  // 🔹 /report 실행
  // =========================
  async execute(
    interaction,
    client
  ) {

    // =========================
    // 🔹 블랙리스트 불러오기
    // =========================
    const blacklist =
      JSON.parse(

        fs.readFileSync(
          './data/blacklist.json'
        )

      )

    // =========================
    // 🔹 블랙리스트 검사
    // =========================
    const blockedUser =
      blacklist.find(

        data =>
          data.userId ===
          interaction.user.id

      )

    // =========================
    // 🔹 차단 유저 확인
    // =========================
    if (blockedUser) {

      return interaction.reply({

        content:
          `❌ 문의가 차단된 유저입니다.\n사유: ${blockedUser.reason}`,

        ephemeral: true

      })

    }

    // =========================
    // 🔹 문의 선택창 생성
    // =========================
    const selectMenu =
      new StringSelectMenuBuilder()

        .setCustomId(
          'report_select'
        )

        .setPlaceholder(
          '문의 종류를 선택하세요'
        )

        .addOptions(

          {
            label: '버그 신고',
            value: 'bug',
            emoji: '🐛'
          },

          {
            label: '유저 신고',
            value: 'user',
            emoji: '🚨'
          },

          {
            label: '문의',
            value: 'question',
            emoji: '❓'
          },

          {
            label: '건의사항',
            value: 'suggestion',
            emoji: '💡'
          }

        )

    // =========================
    // 🔹 ActionRow 생성
    // =========================
    const row =
      new ActionRowBuilder()

        .addComponents(
          selectMenu
        )

    // =========================
    // 🔹 선택창 전송
    // =========================
    await interaction.reply({

      content:
        '📩 문의 종류를 선택하세요.',

      components: [row],

      ephemeral: false

    })

  },

  // =========================
  // 🔹 선택창 처리
  // =========================
  async selectHandler(
    interaction,
    client
  ) {

    // =========================
    // 🔹 블랙리스트 불러오기
    // =========================
    const blacklist =
      JSON.parse(

        fs.readFileSync(
          './data/blacklist.json'
        )

      )

    // =========================
    // 🔹 블랙리스트 검사
    // =========================
    const blockedUser =
      blacklist.find(

        data =>
          data.userId ===
          interaction.user.id

      )

    // =========================
    // 🔹 차단 유저 확인
    // =========================
    if (blockedUser) {

      return interaction.reply({

        content:
          `❌ 문의가 차단된 유저입니다.\n사유: ${blockedUser.reason}`,

        ephemeral: true

      })

    }

    // 🔹 서버
    const guild =
      interaction.guild

    // 🔹 reporter 역할 찾기
    const adminRole =
      guild.roles.cache.find(

        role =>
          role.name ===
          'reporter'

      )

    // 🔹 역할 없으면 종료
    if (!adminRole) {

      return interaction.reply({

        content:
          '❌ reporter 역할이 없습니다.',

        ephemeral: true

      })

    }

    // =========================
    // 🔹 문의 종류
    // =========================
    const reportType =
      interaction.values[0]

    // =========================
    // 🔹 문의 이름
    // =========================
    let reportName =
      '문의'

    if (
      reportType === 'bug'
    ) {
      reportName =
        '버그 신고'
    }

    if (
      reportType === 'user'
    ) {
      reportName =
        '유저 신고'
    }

    if (
      reportType === 'question'
    ) {
      reportName =
        '문의'
    }

    if (
      reportType === 'suggestion'
    ) {
      reportName =
        '건의사항'
    }

    // =========================
    // 🔹 username
    // =========================
    const username =
      interaction.user.username
        .toLowerCase()

    // =========================
    // 🔹 유저 ID 뒤 4자리
    // =========================
    const userIdLast4 =
      interaction.user.id.slice(-4)

    // =========================
    // 🔹 최종 채널 이름
    // =========================
    const channelName =
      `report-${username}-${userIdLast4}`

    // =========================
    // 🔹 기존 문의 확인
    // =========================
    const existingChannel =
      guild.channels.cache.find(

        ch =>
          ch.name ===
          channelName

      )

    // 🔹 이미 문의 존재
    if (existingChannel) {

      return interaction.reply({

        content:
          `❌ 이미 문의 채널이 있습니다: ${existingChannel}`,

        ephemeral: true

      })

    }

    // =========================
    // 🔹 문의 채널 생성
    // =========================
    const channel =
      await guild.channels.create({

        // 🔹 채널 이름
        name: channelName,

        // 🔹 텍스트 채널
        type:
          ChannelType.GuildText,

        // 🔹 권한 설정
        permissionOverwrites: [

          // everyone 차단
          {
            id: guild.id,

            deny: [
              PermissionFlagsBits.ViewChannel
            ]
          },

          // 문의 유저 허용
          {
            id: interaction.user.id,

            allow: [

              PermissionFlagsBits.ViewChannel,

              PermissionFlagsBits.SendMessages,

              PermissionFlagsBits.ReadMessageHistory

            ]
          },

          // reporter 역할 허용
          {
            id: adminRole.id,

            allow: [

              PermissionFlagsBits.ViewChannel,

              PermissionFlagsBits.SendMessages,

              PermissionFlagsBits.ReadMessageHistory

            ]
          }

        ]

      })

    // =========================
    // 🔹 문의 임베드 생성
    // =========================
    const embed =
      new EmbedBuilder()

        .setTitle(
          `📩 ${reportName}`
        )

        .setDescription(
          '관리자가 곧 응답합니다.'
        )

        .addFields(

          {
            name: '신고자',

            value:
              `${interaction.user}`,

            inline: true
          },

          {
            name: '유저 ID',

            value:
              interaction.user.id,

            inline: true
          },

          {
            name: '문의 종류',

            value:
              reportName,

            inline: true
          }

        )

        .setColor('Blue')

        .setFooter({

          text:
            'Luna Report System'

        })

        .setTimestamp()

    // =========================
    // 🔹 문의 종료 버튼
    // =========================
    const buttonRow =
      new ActionRowBuilder()

        .addComponents(

          new ButtonBuilder()

            .setCustomId(
              'close_ticket'
            )

            .setLabel(
              '문의 종료'
            )

            .setStyle(
              ButtonStyle.Danger
            )

        )

    // =========================
    // 🔹 문의 채널 메시지 전송
    // =========================
    await channel.send({

      // 🔹 reporter 역할 멘션
      content:
        `<@&${adminRole.id}>`,

      embeds: [embed],

      components: [buttonRow]

    })

    // =========================
    // 🔹 유저 성공 메시지
    // =========================
    await interaction.reply({

      content:
        `✅ 문의 채널 생성 완료: ${channel}`,

      ephemeral: true

    })

  },

  // =========================
  // 🔹 버튼 처리
  // =========================
  async buttonHandler(
    interaction,
    client
  ) {

    // 🔹 reporter 역할 찾기
    const adminRole =
      interaction.guild.roles.cache.find(

        role =>
          role.name ===
          'reporter'

      )

    // 🔹 권한 체크
    if (

      !interaction.member.roles.cache.has(
        adminRole.id
      )

    ) {

      return interaction.reply({

        content:
          '❌ 문의 종료 권한이 없습니다.',

        ephemeral: true

      })

    }

    // 🔹 삭제 메시지
    await interaction.reply({

      content:
        '🗑️ 3초 후 문의 채널이 삭제됩니다...'

    })

    // 🔹 3초 후 삭제
    setTimeout(async () => {

      try {

        // 🔹 삭제 가능 여부 확인
        if (
          interaction.channel.deletable
        ) {

          await interaction.channel.delete()

        }

      } catch (err) {

        console.error(err)

      }

    }, 3000)

  }

}
