var app = angular.module("complaintApp", []);

app.controller("complaintController", function($scope){

$scope.complaints = [];

$scope.submitted = false;
$scope.isSubmitting = false;

$scope.submitComplaint = function(){

$scope.submitted = true;

if($scope.isSubmitting) return;

if(!$scope.complaint ||
!$scope.complaint.name ||
!$scope.complaint.email ||
!$scope.complaint.contact ||
!$scope.complaint.category ||
!$scope.complaint.description ||
!$scope.complaint.priority)
{
return;
}

$scope.isSubmitting = true;

var newComplaint = {
name: $scope.complaint.name,
email: $scope.complaint.email,
contact: $scope.complaint.contact,
category: $scope.complaint.category,
description: $scope.complaint.description,
priority: $scope.complaint.priority,
status: "Pending"
};

$scope.complaints.push(newComplaint);

alert("Complaint registered successfully");

$scope.complaint = {};
$scope.submitted = false;

$scope.isSubmitting = false;

};

});