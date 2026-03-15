using Microsoft.AspNetCore.Mvc;
using OpenAI.Interfaces;
using OpenAI.ObjectModels.RequestModels;
using OpenAI.ObjectModels;

namespace Veredicta.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AiController : ControllerBase
    {
        private readonly IOpenAIService _openAiService;

        public AiController(IOpenAIService openAiService)
        {
            _openAiService = openAiService;
        }

        [HttpPost("gerar-roteiro")]
        public async Task<IActionResult> GerarRoteiro([FromBody] string tema)
        {
            try
            {
                if (string.IsNullOrEmpty(tema)) return BadRequest("O tema não pode estar vazio.");

                var completionResult = await _openAiService.ChatCompletion.CreateCompletion(new ChatCompletionCreateRequest
                {
                    Messages = new List<ChatMessage>
                    {
                        ChatMessage.FromSystem("Você é um especialista em marketing jurídico. Crie roteiros de vídeos curtos (Reels/TikTok) para advogados sobre o tema fornecido."),
                        ChatMessage.FromUser(tema)
                    },
                    Model = Models.Gpt_4o
                });

                if (completionResult.Successful)
                {
                    return Ok(new { roteiro = completionResult.Choices.First().Message.Content });
                }

                return StatusCode(500, completionResult.Error?.Message);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Erro interno: {ex.Message}");
            }
        }
    }
}