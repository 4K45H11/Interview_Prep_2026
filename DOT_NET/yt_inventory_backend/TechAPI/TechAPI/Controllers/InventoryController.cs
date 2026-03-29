using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using TechAPI.Models;


namespace TechAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InventoryController : ControllerBase
    {
        [HttpPost]
        public ActionResult SaveInventoryData(InventoryClass InventoryDto)
        {
            SqlConnection connection = new SqlConnection
            {
                ConnectionString = "Server=DESKTOP-8OB3F2H\\SQLEXPRESS;Database=MyDatabase;Trusted_Connection=True;Encrypt=False;"
            };

            SqlCommand command = new SqlCommand
            {
                CommandText= "sp_SaveInventoryData", //peocedure name;
                CommandType = System.Data.CommandType.StoredProcedure,
                Connection = connection
            };

            command.Parameters.AddWithValue("@PrductId", InventoryDto.PrductId);
            command.Parameters.AddWithValue("@ProductName", InventoryDto.ProductName);
            command.Parameters.AddWithValue("@StockAvailabe", InventoryDto.StockAvailabe);
            command.Parameters.AddWithValue("@ReorderStock", InventoryDto.ReorderStock);

            connection.Open();
            command.ExecuteNonQuery();
            connection.Close();

            return Ok("Inventory Data Saved");
        }
    }
}
