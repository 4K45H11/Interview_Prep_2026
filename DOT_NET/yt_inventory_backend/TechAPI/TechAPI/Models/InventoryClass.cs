namespace TechAPI.Models
{
    public class InventoryClass
    {
        #region Properties
        public int PrductId { get; set; }

        public string ProductName { get; set; }

        public int StockAvailabe { get; set; }

        public int ReorderStock {  get; set; }

        #endregion
    }
}
