sap.ui.define([
	"./BaseController",
	"sap/m/MessageBox",
	"sap/ui/model/json/JSONModel"
], function (BaseController, MessageBox, JSONModel) {
	"use strict";

	return BaseController.extend("ui5.controller.Main", {
		
onInit: function () {
    // tạo ODataModel nếu chưa có
    if (!this.getModel("oModel")) {
        var oODataModel = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/ZVENDOR_SRV/");
        this.getView().setModel(oODataModel, "oModel");
    }

    // tạo JSONModel nếu chưa có
    if (!this.getModel("oJson")) {
        var oJSONModel = new sap.ui.model.json.JSONModel();
        this.getView().setModel(oJSONModel, "oJson");
    }

    var oModel = this.getModel("oModel");
    var oJsonModel = this.getModel("oJson");

    // đọc dữ liệu từ OData
    oModel.read("/VENDORSet", {
        success: function (oData) {
			  console.error("Success", oData);
            var aResults = oData.results;

            // thêm cột tính toán
            for (var i = 0; i < aResults.length; i++) {
                aResults[i].newColumn = aResults[i].VENDORNAME + " - " + aResults[i].LOCATION;
            }

            // set dữ liệu vào JSONModel
            oJsonModel.setData(aResults);
        },
        error: function (err) {
            console.error("OData read failed:", err);
        }
    });
},

		saveFunc: function () {
			var nameRef = this.getView().byId("Cname").getValue().trim();
			var salaryRef = this.getView().byId("salary").getValue().trim();

			var isNameFilled = nameRef !== "";
			var isSalaryFilled = salaryRef !== "";

			if (isNameFilled && isSalaryFilled) {
				MessageBox.success("OK");
			}
			else if (!isNameFilled && !isSalaryFilled) {
				MessageBox.error("Vui lòng nhập đầy đủ Name và Salary!");
			}

			else {
				MessageBox.warning("Bạn mới nhập 1 trong 2 trường. Vui lòng nhập đủ!");
			}

		},
		f4Help:function(){
			// create fragment instance 
			if ( !this.cusName) {
			this.cusName = sap.ui.xmlfragment("ui5.fragments.Name", this);
				this.getView().addDependent(this.cusName);
			}
			this.cusName.open();
		},

			onValueHelpDialogClose: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem"),
				oInput = this.byId("Cname");

			if (!oSelectedItem) {
				oInput.resetProperty("value");
				return;
			}

			oInput.setValue(oSelectedItem.getTitle());
		}
	});
});
